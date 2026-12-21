import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
import { subscribe } from 'node:diagnostics_channel';
import { createRequire } from 'node:module';
import pino, { type DestinationStream, type Logger, type LoggerOptions } from 'pino';
import { serializeError } from './redact.js';

export { redact, serializeError } from './redact.js';
export type { Logger };

// Vector sets and routes by these top-level keys (`app` picks the stream), so a log line must never
// carry them: app, host, environment, pr, container, container_name, stream, timestamp. The base
// `service` is the one exception; it matches the container's service name.
const requestContext = new AsyncLocalStorage<{ req_id: string }>();

export const redactPaths = [
  'authorization',
  'cookie',
  '["set-cookie"]',
  '*.authorization',
  '*.cookie',
  '*["set-cookie"]',
  ...[
    'token',
    'access_token',
    'refresh_token',
    'code',
    'code_verifier',
    'password',
    'client_secret',
  ].flatMap((key) => [key, `*.${key}`]),
];

export type LoggerConfig = Pick<LoggerOptions, 'level'> & { destination?: DestinationStream };

/** pino-pretty's path when the app installed it; production images do not. */
function prettyTarget() {
  try {
    return createRequire(import.meta.url).resolve('pino-pretty');
  } catch {
    return undefined;
  }
}

/** Creates the JSON stdout logger for one service: string levels, `message` key, redacted errors. */
export function createLogger(service: string, { level, destination }: LoggerConfig = {}): Logger {
  const testing = Boolean(process.env.VITEST);
  const pretty =
    !destination && !testing && process.env.NODE_ENV !== 'production' ? prettyTarget() : undefined;
  const options: LoggerOptions = {
    level: level ?? process.env.LOG_LEVEL ?? (testing ? 'silent' : 'info'),
    base: { service },
    messageKey: 'message',
    timestamp: pino.stdTimeFunctions.isoTime,
    formatters: { level: (label) => ({ level: label }) },
    serializers: { err: serializeError },
    redact: { paths: redactPaths, censor: '<redacted>' },
    // A copy: pino merges each event's fields into the object the mixin returns.
    mixin: () => ({ ...requestContext.getStore() }),
    ...(pretty ? { transport: { target: pretty, options: { messageKey: 'message' } } } : {}),
  };
  return destination ? pino(options, destination) : pino(options);
}

/** Accepts a caller's request id only when it is short and harmless to log; otherwise makes one. */
export function requestId(incoming?: string | null) {
  return incoming && /^[A-Za-z0-9_-]{1,64}$/.test(incoming) ? incoming : randomUUID();
}

/** Runs `fn` so every line it logs, including from async work it starts, carries `req_id`. */
export function runWithRequestId<T>(req_id: string, fn: () => T): T {
  return requestContext.run({ req_id }, fn);
}

/** The `req_id` of the request being handled, if any. */
export function getRequestId() {
  return requestContext.getStore()?.req_id;
}

type UndiciRequest = { origin?: string | URL; method?: string };
const outgoing = new WeakMap<object, { started: number; req_id?: string }>();

/** Host of an undici request origin; never its path or query. */
function hostOf(origin: string | URL | undefined) {
  return origin ? (URL.parse(String(origin))?.hostname ?? 'unknown') : 'unknown';
}

/** Logs every outgoing fetch/undici request (host, method, status, duration) from undici's diagnostics channels. */
export function logOutgoingHttp(logger: Logger) {
  subscribe('undici:request:create', (message) => {
    const { request } = message as { request: UndiciRequest };
    outgoing.set(request, { started: performance.now(), ...requestContext.getStore() });
  });
  /** Finishes one request's event, restoring the `req_id` captured when it started. */
  const finish = (request: UndiciRequest, fields: Record<string, unknown>) => {
    const start = outgoing.get(request);
    if (!start) return;
    outgoing.delete(request);
    const event = {
      remote_host: hostOf(request.origin),
      method: request.method,
      duration_ms: Math.round(performance.now() - start.started),
      ...(start.req_id ? { req_id: start.req_id } : {}),
      ...fields,
    };
    if ('error' in fields) logger.warn(event, 'outgoing request failed');
    else logger.info(event, 'outgoing request');
  };
  subscribe('undici:request:headers', (message) => {
    const { request, response } = message as {
      request: UndiciRequest;
      response: { statusCode: number };
    };
    finish(request, { status: response.statusCode });
  });
  subscribe('undici:request:error', (message) => {
    const { request, error } = message as { request: UndiciRequest; error: unknown };
    finish(request, { error: error instanceof Error ? error.name : 'Error' });
  });
}

/** Logs uncaught exceptions (fatal) and unhandled rejections (error), flushes, then exits 1 as Node would. */
export function installProcessHandlers(logger: Logger) {
  /** Logs, flushes and exits. */
  const crash = (level: 'fatal' | 'error', message: string) => (err: unknown) => {
    logger[level]({ err }, message);
    logger.flush();
    process.exit(1);
  };
  process.on('uncaughtException', crash('fatal', 'uncaught exception'));
  process.on('unhandledRejection', crash('error', 'unhandled rejection'));
}
