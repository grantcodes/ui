// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { installErrorReporting } from '../src/browser.js';

/** Installs reporting with `fetch` stubbed and `sendBeacon` present or absent. */
function setup({ beacon = false } = {}) {
  const fetchSpy = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal('fetch', fetchSpy);
  const beaconSpy = vi.fn(() => true);
  Object.defineProperty(navigator, 'sendBeacon', {
    value: beacon ? beaconSpy : undefined,
    configurable: true,
  });
  const reporting = installErrorReporting({ url: '/client-errors', inApp: true });
  const reports = () =>
    fetchSpy.mock.calls.map(([, init]) => JSON.parse((init as RequestInit).body as string));
  return { ...reporting, fetchSpy, beaconSpy, reports };
}

let uninstall = () => {};

describe('installErrorReporting', () => {
  afterEach(() => {
    uninstall();
    vi.unstubAllGlobals();
    window.history.pushState({}, '', '/');
  });

  it('posts a scrubbed text/plain keepalive report and returns its ref', () => {
    window.history.pushState({}, '', '/lists/42?q=secret');
    const reporting = setup();
    uninstall = reporting.uninstall;
    const ref = reporting.report(
      new Error(`Failed ${window.location.origin}/api/x and https://feeds.example/a.xml`),
      'render',
      'at List',
    );
    expect(ref).toMatch(/^[a-f0-9]{8}$/);
    const [url, init] = reporting.fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('/client-errors');
    expect(init).toMatchObject({
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      keepalive: true,
    });
    expect(reporting.reports()[0]).toMatchObject({
      ref,
      kind: 'render',
      name: 'Error',
      message: 'Failed /api/x and <url>',
      componentStack: 'at List',
      path: '/lists/42',
      app: true,
    });
    expect(init.body).not.toMatch(/secret|feeds\.example/);
  });

  it('prefers sendBeacon when the browser queues the report', () => {
    const reporting = setup({ beacon: true });
    uninstall = reporting.uninstall;
    reporting.report(new Error('boom'));
    expect(reporting.beaconSpy).toHaveBeenCalledWith('/client-errors', expect.any(String));
    expect(reporting.fetchSpy).not.toHaveBeenCalled();
  });

  it('reports uncaught errors and unhandled rejections until uninstalled', () => {
    const reporting = setup();
    window.dispatchEvent(new ErrorEvent('error', { error: new Error('uncaught') }));
    window.dispatchEvent(new ErrorEvent('error', { message: 'Script error.' }));
    const rejection = new Event('unhandledrejection') as PromiseRejectionEvent;
    Object.defineProperty(rejection, 'reason', { value: 'rejected' });
    window.dispatchEvent(rejection);
    reporting.uninstall();
    window.dispatchEvent(new ErrorEvent('error', { error: new Error('after') }));
    expect(reporting.reports().map(({ kind, message }) => ({ kind, message }))).toEqual([
      { kind: 'error', message: 'uncaught' },
      { kind: 'rejection', message: 'rejected' },
    ]);
  });

  it('dedupes repeats and stops after five reports a page', () => {
    const reporting = setup();
    uninstall = reporting.uninstall;
    expect(reporting.report(new Error('boom'), 'render')).not.toBeNull();
    expect(reporting.report(new Error('boom'), 'render')).toBeNull();
    for (let i = 0; i < 4; i++) expect(reporting.report(new Error(`e${i}`))).not.toBeNull();
    expect(reporting.report(new Error('sixth'))).toBeNull();
    expect(reporting.reports()).toHaveLength(5);
  });
});
