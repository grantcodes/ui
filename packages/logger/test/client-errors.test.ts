import { describe, expect, it } from 'vitest';
import { createClientErrorHandler } from '../src/client-errors.js';
import { capture, expectNoVectorKeys } from './helpers.js';

/** A handler logging to captured lines, keyed by an `x-ip` test header. */
function setup() {
  const { log, lines } = capture();
  const handle = createClientErrorHandler(log, {
    clientIp: (request) => request.headers.get('x-ip') ?? undefined,
  });
  const post = (body: string, ip = '1.1.1.1') =>
    handle(
      new Request('https://app.example/client-errors', {
        method: 'POST',
        headers: {
          'content-type': 'text/plain',
          authorization: 'Bearer stale',
          'user-agent': 'iPhone OS 17_5',
          'x-ip': ip,
        },
        body,
      }),
    );
  return { handle, post, lines };
}

describe('createClientErrorHandler', () => {
  it('logs a bounded, redacted report as a browser client error without Vector-owned keys', async () => {
    const { post, lines } = setup();
    const res = await post(
      JSON.stringify({
        ref: 'abcd1234',
        kind: 'render',
        name: 'TypeError',
        app: false,
        path: '/channel/*/*',
        message: 'x is not a function ?token=secret',
        stack: 'y'.repeat(7000),
        componentStack: 'at Post',
        extra: 'dropped',
      }),
    );
    expect(res.status).toBe(204);
    expect(lines).toHaveLength(1);
    const [entry] = lines;
    expect(entry).toMatchObject({
      level: 'error',
      message: 'client error',
      source: 'browser',
      ref: 'abcd1234',
      kind: 'render',
      in_app: false,
      user_agent: 'iPhone OS 17_5',
      path: '/channel/*/*',
      component_stack: 'at Post',
      err: { name: 'TypeError', message: 'x is not a function ?token=<redacted>' },
    });
    expect(entry.err.stack).toHaveLength(4000);
    expect(entry).not.toHaveProperty('extra');
    expect(JSON.stringify(entry)).not.toMatch(/secret|stale/);
    expectNoVectorKeys(lines);
  });

  it('logs in_app from the report and drops a malformed ref', async () => {
    const { post, lines } = setup();
    await post(JSON.stringify({ kind: 'error', app: true, ref: 'not-a-ref', message: 'm' }));
    expect(lines[0].in_app).toBe(true);
    expect(lines[0]).not.toHaveProperty('ref');
  });

  it('rejects malformed, oversized and non-POST requests without logging', async () => {
    const { handle, post, lines } = setup();
    expect((await post('not json')).status).toBe(400);
    expect((await post('null')).status).toBe(400);
    expect((await post(JSON.stringify({ kind: 'other' }))).status).toBe(400);
    expect((await post('z'.repeat(9000))).status).toBe(413);
    expect((await handle(new Request('https://app.example/client-errors'))).status).toBe(405);
    expect(lines).toEqual([]);
  });

  it('allows 20 reports per client IP per ten minutes', async () => {
    const { post } = setup();
    const report = JSON.stringify({ kind: 'error', message: 'm' });
    for (let i = 0; i < 20; i++) expect((await post(report)).status).toBe(204);
    expect((await post(report)).status).toBe(429);
    expect((await post(report, '2.2.2.2')).status).toBe(204);
  });
});
