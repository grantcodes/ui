const rendered = new WeakSet<Element>();

type ElenaInternals = HTMLElement & {
  _hydrated?: boolean;
  _templateStrings?: unknown;
  _templateParts?: unknown;
  requestUpdate?: () => void;
};

/**
 * Re-renders the Elena primitives nested in `root`'s render output after `root` re-renders.
 *
 * Elena 1.0.1 morphs into nested Elena elements when a parent re-renders, emptying what they
 * rendered and removing their `hydrated` attribute (https://github.com/arielsalminen/elena/issues/7,
 * fix proposed in PR #8). Call this from `updated()` of a primitive whose template contains other
 * Elena primitives; remove it once the fix ships.
 */
export function restoreNested(root: Element) {
  // The first render inserts the children, which then render themselves.
  if (!rendered.has(root)) {
    rendered.add(root);
    return;
  }
  for (const element of root.querySelectorAll<ElenaInternals>('*')) {
    if (!element._hydrated) continue;
    if (!element.hasAttribute('hydrated')) element.setAttribute('hydrated', '');
    if (!element._templateStrings) continue;
    // Forgetting the previous template makes the next render rebuild instead of patch.
    element._templateStrings = undefined;
    element._templateParts = undefined;
    element.requestUpdate?.();
  }
}
