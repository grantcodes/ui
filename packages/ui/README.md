# grant.codes UI

A personal component system. Consumer agent guidance lives in the [`grantcodes-design-system` skill](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-system); install it with `npx skills add grantcodes/ui --skill grantcodes-design-system`. Design direction for pages built with it (section choice, rhythm, copy) is in [`grantcodes-design-taste`](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-taste): `npx skills add grantcodes/ui --skill grantcodes-design-taste`.

Components are built with Lit web components using CSS modules for styles with theming provided by my custom style dictionary.

## Installing

```bash
npm install @grantcodes/ui
```

## Usage

Everything should mostly just work out of the box, without much setup 🤞.

Components can be used directly in HTML or imported as ES modules.

```html
<grantcodes-button>Click me</grantcodes-button>
```

```javascript
import { GrantCodesButton } from '@grantcodes/ui/components/button/button.js';
```

For Astro projects, pair this package with `@grantcodes/astro` for the lowest-friction setup.

### Vite CSS import attributes

Add the typed Vite plugin when components import CSS with `{ type: 'css' }`:

```javascript
import { cssImportAttributes } from '@grantcodes/ui/vite-plugin';

export default { plugins: [cssImportAttributes()] };
```

For TypeScript, opt in to the matching CSS declaration with:

```ts
import '@grantcodes/ui/css-import-attributes';
```

### Button content

Use the default slot for the label and `slot="start"` / `slot="end"` for icons or
other non-interactive content. Named slots get CSS spacing and edge padding without
client-side content detection; empty slots add no gaps.

```html
<grantcodes-button>
  <span slot="start" aria-hidden="true">★</span>
  Save
  <span slot="end">3</span>
</grantcodes-button>
```

A direct `grantcodes-icon` in the default slot signals icon-only layout without an
attribute. Icons beside a label must use `start` or `end` instead. Give a standalone
icon an accessible name using `role="img"` and `aria-label`.

Keep slot composition static: Chromium can retain stale padding and icon-only
styling after children or their `slot` attributes change. The shadow-CSS `@scope`
workaround has no JavaScript fallback.

### Button groups

`grantcodes-button-group` defaults to joined, horizontal buttons. Use `variant="spaced"`
for separate actions and `orientation="vertical"` to stack either variant. The default
slot accepts existing buttons and links; joined corner styling applies to `grantcodes-button`.

```html
<grantcodes-button-group variant="spaced" aria-label="Reader navigation">
  <grantcodes-button disabled>Previous</grantcodes-button>
  <grantcodes-button>Next</grantcodes-button>
  <grantcodes-button><span role="img" aria-label="Close reader">×</span></grantcodes-button>
</grantcodes-button-group>
```

The host defaults to `role="group"`; name it with `aria-label` or `aria-labelledby`.
Each action needs its own accessible name (including icon-only content, as above).
The group adds no tab stop or arrow-key handling: native Tab navigation and disabled
button behaviour remain unchanged. It is not an ARIA toolbar.

Spacing uses `--g-button-group-gap`, falling back to `--g-spacing-sm`. The `base` part
exposes the flex layout for wrapping and overflow overrides. Groups wrap by default
and leave overflow visible so focus indicators are not clipped. For a scrolling row:

```css
grantcodes-button-group.scrolling::part(base) {
  flex-wrap: nowrap;
  overflow: auto;
  padding: calc(var(--g-focus-ring-width-default) + var(--g-focus-ring-offset-default));
}
```

The existing React `ButtonGroup` export accepts the same `variant`, `orientation`,
and standard ARIA attributes.

### Icons

`grantcodes-icon` and its React `Icon` wrapper accept slotted SVG content; they do
not look up icon names. Use any SVG, including your own.

For Lit, `@grantcodes/ui/icons` re-exports Lucide SVG strings:

```ts
import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { Reply } from '@grantcodes/ui/icons';
import '@grantcodes/ui/components/icon/icon.js';

html`<grantcodes-icon aria-hidden="true">${unsafeHTML(Reply)}</grantcodes-icon>`;
```

For React, `@grantcodes/ui/icons/react` re-exports `lucide-react` components and types:

```tsx
import { Icon } from '@grantcodes/ui/react';
import { Reply } from '@grantcodes/ui/icons/react';

<Icon><Reply aria-hidden="true" /></Icon>;

// The SVG components also work without the wrapper.
<Reply size="1em" role="img" aria-label="Reply" />;
```

The wrapper sizes slotted SVGs to `1em`. Standalone Lucide components default to
24px; pass `size="1em"` to follow surrounding text. Colour inherits `currentColor`.
Hide decorative SVGs with `aria-hidden="true"`; give meaningful SVGs `role="img"`
and `aria-label`. Icon-only buttons still need an accessible name on the button.

Named imports from `@grantcodes/ui/icons/react` allow ESM bundlers to remove unused
icons. This entry is separate from `@grantcodes/ui/react` to avoid name collisions
such as `Icon`, `Menu`, and `Map`. The static SVG entry remains unchanged.

### Chat

`@grantcodes/ui/chat` is a DOM-free chat core (events, reducer, controller, SSE and
OpenAI stream helpers) that also runs on a server; the `grantcodes-chat-*` components
render it. See [the chat kit guide](src/chat/README.md).

## Creating a new component

To create a new component run `npm run generate`. Uses plop.js for scaffolding.
