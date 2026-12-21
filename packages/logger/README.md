# @grantcodes/logger

A framework-neutral [pino](https://getpino.io) logger for apps whose container stdout is shipped to OpenObserve by Vector.

Each line is one JSON object with a string `level`, a `message`, an ISO `time` and a `service` field, without pid or hostname. Credentials are redacted and errors are serialised as a bounded `{ name, message, stack }`. Lines never carry the keys Vector sets itself: `app`, `host`, `environment`, `pr`, `container`, `container_name`, `stream` and `timestamp`.

```sh
pnpm add @grantcodes/logger
pnpm add -D pino-pretty # optional: readable output outside production
```

## Node

```ts
import {
  createLogger,
  getRequestId,
  installProcessHandlers,
  logOutgoingHttp,
  requestId,
  runWithRequestId,
} from '@grantcodes/logger';

export const logger = createLogger('web'); // level: LOG_LEVEL ?? 'info'; silent under Vitest
logOutgoingHttp(logger); // one `outgoing request` line per fetch: remote_host, method, status, duration_ms
installProcessHandlers(logger); // logs uncaught exceptions and unhandled rejections, then exits 1

// In any server's request middleware, so every line the request causes carries `req_id`:
const id = requestId(request.headers.get('x-request-id')); // the caller's id if safe, else a UUID
const response = await runWithRequestId(id, () => next());
```

`pino-pretty` is used when it is installed and `NODE_ENV` is not `production`; otherwise output is JSON.

## Hono

```ts
import { requestLogger } from '@grantcodes/logger/hono';

app.use('*', requestLogger(logger, { skip: ['/healthz', '/readyz'] }));
```

One `request` line per request with `method`, the matched `route` (never the raw path), `status` and `duration_ms`; 4xx logs as `warn`, 5xx as `error`. It sets the `x-request-id` response header and `c.get('log')`. Requires Hono 4.

## Browser crash reports

Server, with any framework that hands you a `Request`:

```ts
import { createClientErrorHandler } from '@grantcodes/logger/client-errors';

const handleClientError = createClientErrorHandler(logger, {
  clientIp: (request) => request.headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
});
// Hono: app.post('/client-errors', (c) => handleClientError(c.req.raw))
```

It allows 20 reports per IP per ten minutes and 8 KB per report, and logs a `client error` line with `source: "browser"`, `ref`, `kind`, `in_app`, `path`, `user_agent`, `err` and `component_stack`.

Browser:

```ts
import { createLogger, installErrorReporting } from '@grantcodes/logger/browser';

const { report } = installErrorReporting({ url: '/client-errors' });
// In an error boundary: const ref = report(error, 'render', info.componentStack);
```

Reports are sent with `sendBeacon`, or `fetch` with `keepalive`, as `text/plain` so no CORS preflight is needed. Each carries a random 8-character `ref` to show the user. Our origin is stripped from messages and stacks and other URLs are replaced; repeats are dropped and at most five are sent per page. Pass `path` to report a route shape instead of `location.pathname`.

`createLogger(service, { level, transmit })` from `/browser` is pino's browser build: console output, plus an optional `transmit` for `warn` and above.
