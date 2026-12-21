import type { Logger, LoggerOptions } from 'pino';
import pino from 'pino/browser.js';

export type { Logger };
type Transmit = NonNullable<NonNullable<LoggerOptions['browser']>['transmit']>;

/** Creates the browser logger (pino's browser build): console output plus an optional `transmit` for warn and above. */
export function createLogger(
  service: string,
  { level = 'info', transmit }: { level?: string; transmit?: Transmit['send'] } = {},
): Logger {
  return pino({
    level,
    base: { service },
    browser: transmit ? { transmit: { level: 'warn', send: transmit } } : {},
  });
}

export type ClientErrorKind = 'render' | 'error' | 'rejection';

export type ErrorReportingOptions = {
  /** Where `createClientErrorHandler` from `@grantcodes/logger/client-errors` is mounted. */
  url: string;
  /** True when running inside a native app shell; logged as `in_app`. */
  inApp?: boolean;
  /** The path to report; defaults to `location.pathname`. Return a route shape to keep ids out of logs. */
  path?: () => string;
  /** Reports sent per page, so one crash loop cannot flood the endpoint. */
  maxReports?: number;
};

/** Short random id to show the user and log with the report, so the two can be matched. */
export function newRef() {
  return Array.from(crypto.getRandomValues(new Uint8Array(4)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
}

/** Strips our own origin from text and replaces every other URL, which could name something private. */
function scrub(text: string | undefined, limit: number) {
  if (!text) return undefined;
  return text
    .split(window.location.origin)
    .join('')
    .replace(/\b(?:https?|wss?|blob|data):[^\s)'"]+/gi, '<url>')
    .slice(0, limit);
}

/**
 * Reports uncaught errors and unhandled rejections to `url`. Returns `report` for errors caught
 * elsewhere (such as an error boundary's `render` errors) and `uninstall`.
 */
export function installErrorReporting({
  url,
  inApp = false,
  path = () => window.location.pathname,
  maxReports = 5,
}: ErrorReportingOptions) {
  const sent = new Set<string>();

  /** Posts one scrubbed report per distinct failure and returns its `ref`, or null when not sent. */
  function report(error: unknown, kind: ClientErrorKind = 'error', componentStack?: string) {
    try {
      if (sent.size >= maxReports) return null;
      const err =
        error instanceof Error
          ? error
          : new Error(typeof error === 'string' ? error : 'Non-error value thrown');
      const key = `${kind}:${err.name}:${err.message}`;
      if (sent.has(key)) return null;
      sent.add(key);
      const ref = newRef();
      const body = JSON.stringify({
        ref,
        kind,
        name: err.name.slice(0, 100),
        message: scrub(err.message, 500),
        stack: scrub(err.stack, 4000),
        componentStack: scrub(componentStack, 2000),
        path: path(),
        app: inApp,
      });
      // A string body is text/plain, so neither needs a CORS preflight; both outlive a page unload.
      if (!navigator.sendBeacon?.(url, body)) {
        void fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'text/plain' },
          body,
          keepalive: true,
        }).catch(() => {});
      }
      return ref;
    } catch {
      // Reporting a failure must never become one.
      return null;
    }
  }

  const onError = (event: ErrorEvent) => {
    // Cross-origin script errors arrive as "Script error." with no detail worth sending.
    if (event.error) report(event.error, 'error');
  };
  const onRejection = (event: PromiseRejectionEvent) => report(event.reason, 'rejection');
  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onRejection);

  return {
    report,
    uninstall() {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    },
  };
}
