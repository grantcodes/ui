// Elena classes extend HTMLElement when their module loads. Re-exported so pages resolve it through
// @grantcodes/astro, not a dependency they may not hoist.
// Lit's shim rather than @elenajs/ssr's bare class while Lit components still render on the
// server: a Lit class that loads after the bare one extends it and has no setAttribute. Switch to
// '@elenajs/ssr/shim' once Lit is gone.
import { HTMLElement } from '@lit-labs/ssr-dom-shim';

if (!globalThis.HTMLElement?.prototype.setAttribute) {
  globalThis.HTMLElement = HTMLElement as typeof globalThis.HTMLElement;
}
