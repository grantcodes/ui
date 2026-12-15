import { loaders } from './lib/component-loaders.js';

// Tags not requested yet: each register file loads once, when its tag first appears.
const pending = new Map(Object.entries(loaders));

function load(elements: Iterable<Element>) {
  for (const { localName } of elements) {
    const loader = pending.get(localName);
    if (!loader) continue;
    pending.delete(localName);
    loader();
  }
}

// Imported into server bundles too (an Astro or Next layout), where there is nothing to load.
if (typeof document !== 'undefined') {
  load(document.querySelectorAll(':not(:defined)'));
  const observer = new MutationObserver((records) => {
    for (const { addedNodes } of records) {
      for (const node of addedNodes) {
        if (node instanceof Element) load([node, ...node.querySelectorAll(':not(:defined)')]);
      }
    }
    if (!pending.size) observer.disconnect();
  });
  observer.observe(document, { childList: true, subtree: true });
}
