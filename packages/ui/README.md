# grant.codes UI

A personal component system. Consumer agent guidance lives in the [`grantcodes-design-system` skill](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-system); install it with `npx skills add grantcodes/ui --skill grantcodes-design-system`. Design direction for pages built with it (section choice, rhythm, copy) is in [`grantcodes-design-taste`](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-taste): `npx skills add grantcodes/ui --skill grantcodes-design-taste`.

The components are light-DOM custom elements built with [Elena](https://elenajs.com). You write native HTML inside them, and they style it and add behaviour, so most of it works before or without JavaScript. Theming comes from `@grantcodes/style-dictionary`.

Upgrading from 4.x (Lit and the React wrappers)? See [MIGRATION.md](MIGRATION.md).

## Installing

```bash
npm install @grantcodes/ui
```

## Usage

Load the styles and a theme, and register the tags once on the client:

```js
import '@grantcodes/ui'; // registers every tag
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/styles/themes/grantcodes.css';
```

Or register only what a page uses: `import '@grantcodes/ui/components/dialog/dialog.js'`. Or import `@grantcodes/ui/autoload` once instead of the barrel: it loads each tag's script, in its own chunk, the first time the tag appears in the page.

```html
<grantcodes-button variant="outline"><button type="submit" form="settings">Save</button></grantcodes-button>
<grantcodes-button><a href="/docs">Read the docs</a></grantcodes-button>

<grantcodes-form-field>
  <label>Email</label>
  <input type="email" name="email" required />
  <p slot="help">We only use this for receipts.</p>
</grantcodes-form-field>
```

Elements marked `slot="…"` place your markup in a component's regions (`header`, `footer`, `media`, …); there is no shadow DOM, so your own CSS applies as normal.

For Astro, use `@grantcodes/astro`, which adds the styles, server-renders the components that need it and ships content blocks.

### React

React 19 renders the tags directly. Type them with the generated declarations:

```ts
import type { CustomElements } from '@grantcodes/ui/custom-elements';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
}
```

Pass arrays and objects (a map's `markers`, a post's `entry`) as properties, not JSON strings. A map's `markers` show MapLibre's standard pin; for your own markup, use `<grantcodes-map-marker lat={lat} lng={lng}>…</grantcodes-map-marker>` children.

### Buttons and groups

`grantcodes-button` styles the one `<button>` or `<a>` you put in it, so every native attribute works as written. Props: `variant` (`solid`, `outline`, `ghost`), `color` (`primary`, `secondary`, `neutral`, `danger`, `inherit`), `size` (`sm`, `md`, `lg`), `block` and `round`. Put an icon in as a `grantcodes-icon` or `<svg>`; an icon-only button holds only a labelled icon (`<grantcodes-icon role="img" aria-label="Close">`). A disabled link is `<a aria-disabled="true">` with no `href`.

`grantcodes-button-group` joins buttons by default; `variant="spaced"` separates them and `orientation="vertical"` stacks them. It has `role="group"`, so name it with `aria-label`.

```html
<grantcodes-button-group variant="spaced" aria-label="Reader navigation">
  <grantcodes-button><a aria-disabled="true">Previous</a></grantcodes-button>
  <grantcodes-button><a href="/2">Next</a></grantcodes-button>
</grantcodes-button-group>
```

### Icons

`@grantcodes/ui/icons` exports Lucide icons as SVG strings, and `@grantcodes/ui/icons/react` re-exports `lucide-react`. `grantcodes-icon` sizes an SVG you put in it to `1em` and colours it with `currentColor`. Hide decorative icons with `aria-hidden="true"`; give meaningful ones `role="img"` and `aria-label`.

```astro
---
import { Reply } from '@grantcodes/ui/icons';
---
<grantcodes-icon aria-hidden="true" set:html={Reply} />
```

### Microformats posts

`@grantcodes/ui/mf2` holds the helpers behind `grantcodes-post`, which renders a microformats2 entry as a card:

```js
post.options = { sanitize: (html) => DOMPurify.sanitize(html), collapsible: true };
post.entry = { type: ['h-entry'], properties: { content: ['Hello'] } };
```

### Chat

`@grantcodes/ui/chat` is a DOM-free chat core (events, reducer, controller, SSE and OpenAI stream helpers) that also runs on a server; the `grantcodes-chat-*` components render it. See [the chat kit guide](src/chat/README.md).

## Browser support

Baseline newly available. The library uses modern CSS and platform features (`@scope`, `:has()`, popovers, invoker commands, anchor positioning) without polyfills, and guards the newest with feature detection.

## Creating a new component

Run `pnpm generate` (plop). See [AGENTS.md](AGENTS.md) for the component kinds and authoring rules.
