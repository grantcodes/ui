export interface ChildSpec {
  /** Stable identity, including the element type: a node is reused only for the same key. */
  key: string;
  create(): Node;
  update?(node: Node): void;
  /** When it returns false, the cached node is replaced by a new one. */
  matches?(node: Node): boolean;
}

/**
 * Keeps keyed children of `parent` in order before `before`, reusing nodes by key.
 *
 * For primitives whose children carry state (an open `<details>`, focus, a streaming element):
 * Elena's re-render morphs nested elements and resets them, so those children live outside the
 * template and are reconciled here. Nodes only move when out of place.
 */
export function syncChildren(parent: Node, cache: Map<string, Node>, specs: ChildSpec[], before: Node | null = null) {
  const kept = new Map<string, Node>();
  const nodes = specs.map((spec) => {
    const cached = cache.get(spec.key);
    const node = cached && spec.matches?.(cached) !== false ? cached : spec.create();
    spec.update?.(node);
    kept.set(spec.key, node);
    return node;
  });
  for (const [key, node] of cache) {
    if (kept.get(key) !== node) node.parentNode?.removeChild(node);
  }
  cache.clear();
  for (const [key, node] of kept) cache.set(key, node);
  let next = before;
  for (let index = nodes.length - 1; index >= 0; index--) {
    const node = nodes[index] as Node;
    if (node.parentNode !== parent || node.nextSibling !== next) parent.insertBefore(node, next);
    next = node;
  }
}
