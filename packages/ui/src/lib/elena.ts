import {
  type ElenaConstructor,
  Elena as ElenaCore,
  type ElenaElementConstructor,
} from '@elenajs/core';

const early = new WeakMap<HTMLElement, [string, unknown][]>();

/**
 * Elena's `Elena()`, keeping the properties a page set on an element before its tag was defined.
 *
 * Elena 1.0.1 lets the class field defaults replace them when the element upgrades, so a page that
 * sets `list.threads` before `@grantcodes/ui/autoload` loads the tag loses it. Import `Elena` from
 * `@elenajs/core` again once Elena keeps them itself.
 */
export function Elena(superClass: ElenaConstructor): ElenaElementConstructor {
  return ElenaCore(
    class extends superClass {
      // biome-ignore lint/suspicious/noExplicitAny: a mixin constructor must take `any[]`.
      constructor(...args: any[]) {
        super(...args);
        // Runs before the component's class fields, which would overwrite these.
        const values = Object.entries(this);
        if (!values.length) return;
        early.set(this, values);
        for (const [key] of values) Reflect.deleteProperty(this, key);
      }

      // Elena calls this before it reads prop defaults and renders, so the page's values win.
      connectedCallback() {
        Reflect.get(superClass.prototype, 'connectedCallback')?.call(this);
        const values = early.get(this);
        if (!values) return;
        early.delete(this);
        for (const [key, value] of values) Reflect.set(this, key, value);
      }
    },
  );
}
