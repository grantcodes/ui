import { once } from 'node:events';
import { createServer } from 'node:http';
import { Hono } from 'hono';
import { describe, expect, it } from 'vitest';
import { createLogger as createBrowserLogger } from '../src/browser.js';
import { requestLogger } from '../src/hono.js';
import {
  createLogger,
  getRequestId,
  logOutgoingHttp,
  redact,
  requestId,
  runWithRequestId,
} from '../src/index.js';
import { capture, expectNoVectorKeys } from './helpers.js';

describe('createLogger', () => {
  it('writes string levels, a message key, the service and an ISO time without pid or hostname', () => {
    const { log, lines } = capture();
    log.info({ count: 2 }, 'hello');
    expect(lines[0]).toEqual({
      level: 'info',
      time: expect.stringMatching(/^\d{4}-\d\d-\d\dT/),
      service: 'test',
      count: 2,
      message: 'hello',
    });
    expectNoVectorKeys(lines);
  });

  it('is silent under tests unless a level is given', () => {
    const lines: string[] = [];
    createLogger('test', { destination: { write: (line) => lines.push(line) } }).error('nope');
    expect(lines).toEqual([]);
  });

  it('redacts credential fields and serialises errors as a bounded, redacted name/message/stack', () => {
    const { log, lines } = capture();
    log.info(
      {
        authorization: 'Bearer a',
        cookie: 'c',
        'set-cookie': 's',
        token: 't',
        user: { access_token: 'x', code: 'y', name: 'kept' },
      },
      'auth',
    );
    expect(lines[0]).toMatchObject({
      authorization: '<redacted>',
      cookie: '<redacted>',
      'set-cookie': '<redacted>',
      token: '<redacted>',
      user: { access_token: '<redacted>', code: '<redacted>', name: 'kept' },
    });
    const error = Object.assign(new Error('failed ?code=abc123&me=https://site.example/'), {
      cause: new Error('hidden cause'),
      response: { headers: { authorization: 'Bearer raw' } },
    });
    error.stack = `Error: Bearer secret-token\n${'y'.repeat(9000)}`;
    log.error({ err: error }, 'failed');
    expect(lines[1].err).toEqual({
      name: 'Error',
      message: 'failed ?code=<redacted>&me=https://site.example/',
      stack: expect.stringContaining('Bearer <redacted>'),
    });
    expect(lines[1].err.stack).toHaveLength(4000);
    expect(JSON.stringify(lines[1])).not.toMatch(/abc123|hidden cause|raw|secret-token/);
    log.error({ err: { status: 500 } }, 'odd');
    expect(lines[2].err).toEqual({ name: 'NonError', message: 'Non-error value thrown' });
  });

  it('keeps the existing text redaction rules', () => {
    const text = redact(
      'https://auth.example/token?code=abc&state=s.t&me=https://site.example/ {"access_token": "leak", "scope": "read"} Bearer abc.def',
    );
    expect(text).toBe(
      'https://auth.example/token?code=<redacted>&state=<redacted>&me=https://site.example/ {"access_token": "<redacted>", "scope": "read"} Bearer <redacted>',
    );
  });
});

describe('request context', () => {
  it('puts req_id on every line logged inside runWithRequestId, across awaits', async () => {
    const { log, lines } = capture();
    log.info('before');
    await runWithRequestId('req-9', async () => {
      expect(getRequestId()).toBe('req-9');
      await new Promise((resolve) => setTimeout(resolve));
      log.info('inside');
      return 'done';
    });
    log.info('after');
    expect(lines.map((line) => line.req_id)).toEqual([undefined, 'req-9', undefined]);
    expect(getRequestId()).toBeUndefined();
  });

  it('returns the callback result', () => {
    expect(runWithRequestId('r', () => 42)).toBe(42);
  });

  it('accepts only short, safe incoming ids', () => {
    expect(requestId('abc-123')).toBe('abc-123');
    expect(requestId('bad id!')).toMatch(/^[a-f0-9-]{36}$/);
    expect(requestId('x'.repeat(65))).toMatch(/^[a-f0-9-]{36}$/);
    expect(requestId(null)).toMatch(/^[a-f0-9-]{36}$/);
  });
});

describe('requestLogger', () => {
  /** An app with the request logger and routes of every outcome. */
  function loggedApp() {
    const { log, lines } = capture();
    const app = new Hono();
    app.use('*', requestLogger(log));
    app.get('/healthz', (c) => c.text('ok'));
    app.get('/items/:id', (c) => {
      c.get('log').info({ secret_field: 1 }, 'inside');
      return c.text('ok');
    });
    app.get('/missing', (c) => c.text('no', 404));
    app.get('/broken', () => {
      throw new Error('boom');
    });
    app.onError((_err, c) => c.text('error', 500));
    return { app, lines };
  }

  it('logs one event per request with the route pattern and maps status to level', async () => {
    const { app, lines } = loggedApp();
    await app.request('/items/secret-id?q=private');
    await app.request('/missing');
    await app.request('/broken');
    const requests = lines.filter((line) => line.message === 'request');
    expect(
      requests.map(({ level, method, route, status }) => ({ level, method, route, status })),
    ).toEqual([
      { level: 'info', method: 'GET', route: '/items/:id', status: 200 },
      { level: 'warn', method: 'GET', route: '/missing', status: 404 },
      { level: 'error', method: 'GET', route: '/broken', status: 500 },
    ]);
    expect(requests[0].duration_ms).toBeTypeOf('number');
    expect(JSON.stringify(lines)).not.toMatch(/secret-id|private/);
    expectNoVectorKeys(lines);
  });

  it('skips health checks', async () => {
    const { app, lines } = loggedApp();
    await app.request('/healthz');
    expect(lines).toEqual([]);
  });

  it('puts the request id on the response and on every line logged during the request', async () => {
    const { app, lines } = loggedApp();
    const res = await app.request('/items/1', { headers: { 'x-request-id': 'abc-123' } });
    expect(res.headers.get('x-request-id')).toBe('abc-123');
    expect(lines.map((line) => line.req_id)).toEqual(['abc-123', 'abc-123']);
    expect(lines[1]).not.toHaveProperty('secret_field');
    const generated = await app.request('/items/1', { headers: { 'x-request-id': 'bad id!' } });
    expect(generated.headers.get('x-request-id')).toMatch(/^[a-f0-9-]{36}$/);
  });
});

describe('logOutgoingHttp', () => {
  it('logs the host, method, status and request id of fetch calls, never the path', async () => {
    const { log, lines } = capture();
    logOutgoingHttp(log);
    const server = createServer((_req, res) => res.writeHead(201).end()).listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { port } = server.address() as { port: number };
    const app = new Hono();
    app.use('*', requestLogger(log));
    app.get('/', async (c) => {
      await (await fetch(`http://127.0.0.1:${port}/private/feed.xml?token=x`)).text();
      return c.text('ok');
    });
    try {
      await app.request('/', { headers: { 'x-request-id': 'req-1' } });
    } finally {
      server.close();
    }
    const call = lines.find((line) => line.message === 'outgoing request');
    expect(call).toMatchObject({
      remote_host: '127.0.0.1',
      method: 'GET',
      status: 201,
      req_id: 'req-1',
    });
    expectNoVectorKeys(lines);
    expect(JSON.stringify(lines)).not.toMatch(/private|feed\.xml|token/);
  });
});

describe('browser createLogger', () => {
  it('transmits warn and above with the original arguments', () => {
    const sent: Array<[string, unknown[]]> = [];
    const log = createBrowserLogger('web', {
      level: 'silent',
      transmit: (level, event) => sent.push([level, event.messages]),
    });
    const err = new Error('x');
    log.info('quiet');
    log.error({ err, kind: 'render' }, 'client error');
    expect(sent).toEqual([['error', [{ err, kind: 'render' }, 'client error']]]);
  });
});
