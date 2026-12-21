import type { Context, MiddlewareHandler } from 'hono';
import { type Logger, requestId, runWithRequestId } from './index.js';

declare module 'hono' {
  interface ContextVariableMap {
    log: Logger;
  }
}

/** Hono middleware: one event per request (route pattern, never the raw path), and `req_id` on every line it causes. */
export function requestLogger(
  logger: Logger,
  { skip = ['/healthz', '/readyz'] }: { skip?: string[] } = {},
): MiddlewareHandler {
  return async (c: Context, next) => {
    if (skip.includes(c.req.path)) return next();
    const req_id = requestId(c.req.header('x-request-id'));
    const started = performance.now();
    c.set('log', logger);
    c.header('x-request-id', req_id);
    await runWithRequestId(req_id, async () => {
      let status = 500;
      try {
        await next();
        status = c.res.status;
      } finally {
        const event = {
          method: c.req.method,
          // The matched pattern, never the raw path. Not `routePath(c)`: its symbol differs
          // between the CJS and ESM copies of hono.
          route: c.req.routePath,
          status,
          duration_ms: Math.round(performance.now() - started),
        };
        if (status >= 500) logger.error(event, 'request');
        else if (status >= 400) logger.warn(event, 'request');
        else logger.info(event, 'request');
      }
    });
  };
}
