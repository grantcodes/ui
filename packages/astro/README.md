# @grantcodes/astro

[![npm version](https://img.shields.io/npm/v/@grantcodes/astro)](https://www.npmjs.com/package/@grantcodes/astro)
[![license](https://img.shields.io/npm/l/@grantcodes/astro)](https://github.com/grantcodes/ui/blob/main/packages/astro/LICENSE)

Zero-config Astro integration for `@grantcodes/ui` Lit web components. Replaces four manual configuration blocks and an external dependency with a single `integrations: [ui()]` import.

Consumer agent guidance is bundled in the [`grantcodes-design-system` skill](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-system); install it with `npx skills add grantcodes/ui --skill grantcodes-design-system`. Design direction for block pages (section choice, rhythm, copy) is in [`grantcodes-design-taste`](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-taste): `npx skills add grantcodes/ui --skill grantcodes-design-taste`.

## Features

- **Lit SSR** with Declarative Shadow DOM (`<template shadowrootmode="open">`)
- **Automatic Vite configuration** — CSS import attributes, `ssr.noExternal`, `optimizeDeps.exclude`
- **Automatic hydration support** for `client:*` directives and for server-rendered elements registered by a page `<script>`
- **Content blocks and schemas exported from `@grantcodes/astro/blocks`**
- **Config conflict detection and warnings**

## Installation

```bash
npm install @grantcodes/astro
```

Peer dependencies (must be installed separately):

- `astro` `^7.0.0`
- `lit` `^3.2.0`

## Quick Start

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import ui from '@grantcodes/astro';

export default defineConfig({
  integrations: [ui({ theme: 'grantcodes' })],
});
```

Passing `theme` auto-loads the matching `@grantcodes/ui` theme stylesheet for the site and gives bundled OG image generation matching default colors plus bundled local font defaults or fallbacks, depending on the theme.

## Usage

### Importing Components

Import a register file so the element is defined, then render the constructor identifier when you want renderer-managed SSR and hydration. All components render server-side by default with Declarative Shadow DOM:

```astro
---
import { GrantCodesButton } from '@grantcodes/ui/components/button/button.js';
---

<GrantCodesButton variant="primary">Click me</GrantCodesButton>
```

Components render on the server by default. Choose a `client:*` directive only when you want a different rendering or hydration tradeoff:

```astro
<!-- Hydrate as soon as the page loads -->
<GrantCodesButton client:load>Click me</GrantCodesButton>

<!-- Hydrate when scrolled into view -->
<GrantCodesButton client:visible>Click me</GrantCodesButton>

<!-- Skip SSR and render in the browser only -->
<GrantCodesButton client:only="lit">Click me</GrantCodesButton>
```

> Most components work fine without any directive. `client:only="lit"` is a safe fallback when you want predictable browser-only rendering during or after migration.

In most cases, start with no directive and only add a `client:*` directive when the component truly needs it.

Lowercase tags such as `<grantcodes-button>` are never server-rendered by the integration, even when the element is registered on the server. They stay plain HTML and upgrade in the browser once a client `<script>` imports the register file.

A constructor rendered without a directive can still be registered by a plain `<script>` on the page (for example `import '@grantcodes/ui/components/card/card.js'`). The integration loads hydration support in a `<head>` module on every page, so the element hydrates its server-rendered shadow root instead of rendering a second copy. A register import in your own `<head>` script can run before it: import `@grantcodes/astro/hydration-support` first in that script.

#### Directive decision matrix

| Directive | Preserves SSR? | When to use it | Tradeoff |
|-----------|----------------|----------------|----------|
| No directive | Yes | Default choice for components that SSR cleanly and do not need immediate client interactivity | Best SSR output, but depends on SSR compatibility |
| `client:load` | Yes | Use when the component should SSR first, then hydrate as soon as the page loads | More eager client work |
| `client:visible` | Yes | Use when the component can wait to hydrate until it scrolls into view | Better client performance, delayed interactivity |
| `client:only="lit"` | No | Use when you want browser-only rendering because of intermittent SSR constructor trouble, browser-only component behavior, or migration uncertainty around SSR | Gives up SSR benefits in exchange for predictable browser rendering |

`client:only="lit"` is not just an emergency workaround. It is an acceptable long-term choice when your team prefers predictable browser rendering over SSR benefits for a specific component.

### Theme and Styles

Use this decision tree for styles after adopting `@grantcodes/astro`:

1. If you pass `theme` to `ui({ theme: 'grantcodes' })`, the integration loads the bundled theme stylesheet for you.
2. If your app still depends on the shared global UI base styles, keep `@grantcodes/ui/styles/base.css` as a manual app import.
3. Only remove the manual `base.css` import if your app already provides equivalent global UI base styles another way.
4. Do not document or expect automatic `base.css` injection from the integration. It does not happen.

Known-good split (this mirrors `apps/astro/src/layouts/Layout.astro`):

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import ui from '@grantcodes/astro';

export default defineConfig({
  integrations: [
    ui({
      theme: 'grantcodes',
      ogImages: {
        titleTemplate: '%s | grant.codes',
      },
    }),
  ],
});
```

Supported themes: `grantcodes`, `grantina`, `todomap`, `wireframe`.

```astro
---
import '@grantcodes/ui/styles/base.css';
---
```

If you prefer to manage theme styles manually, import the theme stylesheet yourself. Keep theme CSS and `base.css` as separate decisions:

```astro
---
import '@grantcodes/ui/styles/themes/grantcodes.css';
---
```

### OG Images

Bundled OG generation is enabled through the same `ui()` integration:

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import ui from '@grantcodes/astro';

export default defineConfig({
  integrations: [
    ui({
      theme: 'grantcodes',
      ogImages: true,
    }),
  ],
});
```

Set `ogImages: false`, or omit `ogImages`, to disable generation completely; the integration registers no OG build hooks or reads no OG assets.

Use a dedicated local logo when the favicon is not the desired mark:

```javascript
ui({
  theme: 'grantina',
  ogImages: {
    logo: './public/brand-mark.svg',
    titleTemplate: '%s | grant.codes',
  },
});
```

Logo selection is `logo`, then an explicit `favicon`, then `public/favicon.svg` or `public/favicon.png`. Local SVG, PNG, and JPEG assets are supported; ICO files are not. Relative paths resolve from the working directory, while absolute paths work unchanged. Explicit missing, invalid, or unsupported assets fail the build with the asset path. If no default favicon exists, generation continues without a mark.

SVG marks are rasterized before rendering. Their root receives the resolved foreground as its default `color`, so `currentColor` fills and strokes follow the theme while explicitly coloured SVG content remains unchanged. Marks occupy a 60×60 area and retain their aspect ratio.

Theme OG defaults match the selected theme colors. Grantina uses package-managed local Vidaloka (400) for titles and Albert Sans (500) for body copy. For fonts, per-role overrides (`titleFontName`/`titleFontFile`, `bodyFontName`/`bodyFontFile`) take priority over shared `fontName`/`fontFile`; shared overrides take priority over theme defaults.

## Blocks

The integration re-exports the content blocks and schemas from its `./blocks` subpath:

```astro
---
import { Hero, Cards, Cta } from '@grantcodes/astro/blocks';
---

<Hero title="Welcome" />
<Cards cards={[...]} />
```

Available blocks: `accordion`, `cards`, `countdown`, `cta`, `feature-list`, `gallery`, `hero`, `logo-cloud`, `map`, `media-text`, `newsletter`, `pricing`, `stats`, `testimonials`, `text`

### Sveltia CMS previews

`@grantcodes/astro/sveltia` previews block pages in Sveltia CMS as the `BlockRenderer` renders them, in your theme. Call it before `CMS.init()`:

```js
import CMS from '@sveltia/cms'
import { registerBlockPreviews } from '@grantcodes/astro/sveltia'

await registerBlockPreviews(CMS, { collection: 'pages', theme: 'grantcodes' })
CMS.init()
```

Pass `blocks: { type: preview }` to preview your own block types. The map, countdown and testimonial people show labelled placeholders, as the preview runs no component scripts.

## Known Limitations

### Async Components Not SSRable

Components that perform asynchronous operations during render (for example, fetching data inside `render()`) cannot be server-side rendered by `@lit-labs/ssr`. Use `client:only="lit"` for these components.

Other migration signals that make `client:only="lit"` a good fit:

- intermittent SSR constructor trouble during Astro rendering
- components that rely on browser-only behavior
- migrated apps where browser rendering is the safer long-term tradeoff than SSR for a specific component

### DOM Shim Interference

The integration applies a DOM shim on the server that patches `globalThis.HTMLElement` and `globalThis.customElements`. This may interfere with other Astro renderers that also modify global DOM APIs. If you use multiple UI frameworks in the same project, test thoroughly.

### Browser Support

This integration targets modern browsers with native Declarative Shadow DOM support:

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90 |
| Edge | 90 |
| Safari | 16.4 |
| Firefox | 123 |

### `@lit-labs/ssr` Experimental Status

The SSR renderer depends on `@lit-labs/ssr`, which is experimental and does not guarantee API stability. The integration isolates all `@lit-labs/ssr` imports to a single adapter module (`src/ssr/lit-renderer.ts`) to minimize the impact of future API changes.

## Migration

Migrating from `@semantic-ui/astro-lit`? See [MIGRATION.md](./MIGRATION.md).

## Architecture Overview

When initialized, the integration performs these actions:

1. **Registers Lit SSR renderer** via `addRenderer()` — tells Astro to use `@grantcodes/astro/server` for SSR and `@grantcodes/astro/client` for hydration
2. **Injects hydration support** via `injectScript('page', ...)` for page scripts and `injectScript('before-hydration', ...)` for islands — imports `@lit-labs/ssr-client/lit-element-hydrate-support.js`
3. **Applies Vite config** via `updateConfig()` — registers `cssImportAttributes` plugin, sets `ssr.noExternal`, sets `optimizeDeps.exclude`
4. **Warns about conflicting config** via `astro:config:done` hook — detects `resolve.noExternal` duplication and warns

## License

MIT
