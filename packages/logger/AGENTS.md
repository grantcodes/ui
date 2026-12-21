# @grantcodes/logger

Framework-neutral pino logger whose stdout lines Vector ships to OpenObserve. Consumers: TodoMap and together.

## Structure

```text
src/index.ts          # Node entry: createLogger, request context, outgoing HTTP and process handlers
src/redact.ts         # redact() and serializeError(), shared by every entry
src/hono.ts           # /hono: requestLogger middleware (Hono is an optional peer)
src/client-errors.ts  # /client-errors: web-standard Request => Response sink for browser reports
src/browser.ts        # /browser: pino browser logger and installErrorReporting()
test/                 # Vitest; browser.test.ts runs in happy-dom
```

`build` compiles `src` to `dist` with `tsc`; the exports map points at `dist`.

## What does NOT belong here

- Framework adapters beyond the thin Hono middleware: other servers use `runWithRequestId` and `createClientErrorHandler` directly.
- App-specific privacy rules (route shapes, demo-mode switches): consumers pass them in, for example through `installErrorReporting({ path })`.

## Gotchas

- Never log a key Vector sets and routes by: `app`, `host`, `environment`, `pr`, `container`, `container_name`, `stream`, `timestamp`. A browser report's `app` flag is logged as `in_app`, an outgoing host as `remote_host`. Tests assert this with `expectNoVectorKeys`.
- `pino-pretty` is optional and dev-only; `createLogger` falls back to JSON when it cannot resolve it.
- `requestLogger` reads `c.req.routePath`, which Hono 5 removed, and `routePath(c)` breaks across Hono's CJS and ESM copies. Supporting Hono 5 needs a new approach.
