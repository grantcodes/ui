import type { Logger } from 'pino';
import { redact } from './redact.js';

const MAX_BODY = 8192;
const kinds = new Set(['render', 'error', 'rejection']);

export type ClientErrorHandlerOptions = {
  /** The caller's IP for rate limiting; how to read it (proxy headers, socket) depends on the framework. */
  clientIp: (request: Request) => string | undefined;
};

/** Fixed-window limiter: `points` requests per key per `windowMs`. Per process, which is enough to stop one client flooding the logs. */
function rateLimiter(points: number, windowMs: number) {
  const windows = new Map<string, { count: number; resets: number }>();
  return (key: string) => {
    const now = Date.now();
    if (windows.size > 10_000) {
      for (const [stale, window] of windows) if (window.resets <= now) windows.delete(stale);
    }
    const window = windows.get(key);
    if (!window || window.resets <= now) {
      windows.set(key, { count: 1, resets: now + windowMs });
      return true;
    }
    window.count += 1;
    return window.count <= points;
  };
}

/** Bounded, redacted string field from an untrusted report, or undefined. */
function field(value: unknown, limit: number) {
  return typeof value === 'string' && value ? redact(value).slice(0, limit) : undefined;
}

/**
 * Unauthenticated sink for browser crash reports (see `installErrorReporting` in `/browser`):
 * logs each as a bounded, redacted `client error` event with `source: "browser"`.
 */
export function createClientErrorHandler(logger: Logger, { clientIp }: ClientErrorHandlerOptions) {
  const allow = rateLimiter(20, 10 * 60 * 1000);
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    if (!allow(clientIp(request) || 'unknown')) return new Response(null, { status: 429 });
    if (Number(request.headers.get('content-length')) > MAX_BODY) {
      return new Response(null, { status: 413 });
    }
    const text = await request.text();
    if (text.length > MAX_BODY) return new Response(null, { status: 413 });
    let report: Record<string, unknown>;
    try {
      report = JSON.parse(text);
    } catch {
      return new Response(null, { status: 400 });
    }
    if (!report || typeof report !== 'object' || !kinds.has(report.kind as string)) {
      return new Response(null, { status: 400 });
    }
    logger.error(
      {
        source: 'browser',
        ref:
          typeof report.ref === 'string' && /^[a-f0-9]{8}$/.test(report.ref)
            ? report.ref
            : undefined,
        kind: report.kind,
        // Never `app`: Vector routes streams by that key.
        in_app: report.app === true,
        path: field(report.path, 200),
        user_agent: field(request.headers.get('user-agent'), 300),
        err: {
          name: field(report.name, 100),
          message: field(report.message, 500) ?? '',
          stack: field(report.stack, 4000),
        },
        component_stack: field(report.componentStack, 2000),
      },
      'client error',
    );
    return new Response(null, { status: 204 });
  };
}
