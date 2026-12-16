# React setup

React 19 renders custom elements directly, so there are no wrappers: `@grantcodes/ui/react` is gone. Use the [HTML setup](setup-html.md) for the theme and `all.css`, import each component's register file, and write its tag.

```tsx
import '@grantcodes/ui/components/button/button.js';
import '@grantcodes/ui/components/form-field/form-field.js';
import '@grantcodes/ui/components/popover/popover.js';
import { Settings } from '@grantcodes/ui/icons/react';

export function SettingsForm({ saving }: { saving: boolean }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <grantcodes-form-field>
        <label>Email</label>
        <input type="email" name="email" autoComplete="email" required />
        <p slot="help">Used for receipts</p>
      </grantcodes-form-field>
      <grantcodes-popover onToggle={(event: Event) => console.log(event)}>
        <button type="button" slot="trigger"><Settings aria-hidden="true" /> Options</button>
        <p>Changes apply when saved.</p>
      </grantcodes-popover>
      <grantcodes-button>
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </grantcodes-button>
    </form>
  );
}
```

The example prevents submission only to demonstrate wiring; connect the consumer's actual save action.

- **Props:** React 19 sets a prop as a property when the element has one, so pass booleans, arrays and objects as real values (`markers={[…]}`, `entry={item}`, `disabled={false}`). Primitives take changing text through `text`, not children: children are read once.
- **Events:** custom events are `on<event-name>` props in React 19 (`onmenu-toggle`, `ondrawer-toggle`, `onchat-submit`), or `addEventListener` in an effect. Read `event.detail` after narrowing to `CustomEvent`.
- **Light DOM:** components keep their regions as real children (`slot="header"` and so on are markers in light DOM, not shadow slots), so React owns them; composites only add attributes. CSS-only tags such as button and cta take your children as normal. Do not render children into a primitive (avatar, person, map, post, chat, …): set its props. The one exception is a map's `grantcodes-map-marker` children, which React keeps owning.
- **Types:** extend JSX with the generated map:

```ts
import type { CustomElements } from '@grantcodes/ui/custom-elements';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
}
```

- **Icons:** SVG components come from `@grantcodes/ui/icons/react` (Lucide React, the only React entry, with `react` as an optional peer); `@grantcodes/ui/icons` holds SVG **strings** for a button's `icon` prop.
- **Posts:** write `grantcodes-post` and set `options` then `entry`; see [Posts](ui-post.md).

This is client rendering, not evidence of Next.js SSR/RSC support: register components in a client boundary and check the consumer's renderer.
