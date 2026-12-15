# @grantcodes/astro

[![npm version](https://img.shields.io/npm/v/@grantcodes/astro)](https://www.npmjs.com/package/@grantcodes/astro)
[![license](https://img.shields.io/npm/l/@grantcodes/astro)](https://github.com/grantcodes/ui/blob/main/packages/astro/LICENSE)

Astro integration for `@grantcodes/ui`: one `integrations: [ui()]` adds the component styles and theme, makes the components load on the server, and brings content blocks, a microformats post renderer, OG images and Sveltia CMS previews.

Consumer agent guidance is bundled in the [`grantcodes-design-system` skill](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-system); install it with `npx skills add grantcodes/ui --skill grantcodes-design-system`. Design direction for block pages (section choice, rhythm, copy) is in [`grantcodes-design-taste`](https://github.com/grantcodes/ui/tree/main/skills/grantcodes-design-taste): `npx skills add grantcodes/ui --skill grantcodes-design-taste`.

Upgrading from 1.x (Lit SSR)? See [MIGRATION.md](./MIGRATION.md).

## Installation

```bash
npm install @grantcodes/astro @grantcodes/ui
```

Peer dependency: `astro` `^7.0.0`.

## Quick Start

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import ui from '@grantcodes/astro';

export default defineConfig({
  integrations: [ui({ theme: 'grantcodes' })],
});
```

```astro
---
// your layout
import '@grantcodes/ui/styles/base.css';
---
```

## Usage

### Components

`@grantcodes/ui` components are light-DOM custom elements: write the tags in your templates, with your own native HTML inside. Astro renders the tags as plain HTML, so the page is readable before any JavaScript runs, and the integration's autoloader (`@grantcodes/ui/autoload`) loads each tag's script, in its own chunk, on the pages that use it.

```astro
<grantcodes-dialog>
  <dialog id="settings" closedby="any">
    <header slot="header"><h2>Settings</h2></header>
    <p>Content</p>
  </dialog>
</grantcodes-dialog>
<grantcodes-button><button commandfor="settings" command="show-modal">Settings</button></grantcodes-button>
```

Do not render the component classes as Astro components or add `client:*` directives: there is no renderer. To register tags yourself instead, set `autoload: false` and import the register files in a page script (`import '@grantcodes/ui/components/dialog/dialog.js'`).

### Styles and themes

- The integration injects `@grantcodes/ui/styles/components.css` on every page.
- `theme` (`grantcodes`, `grantina`, `todomap` or `wireframe`) also injects that theme's stylesheet, and sets the OG image colours and fonts. Without `theme`, import a theme yourself (`@grantcodes/ui/styles/themes/<name>.css`).
- Import `@grantcodes/ui/styles/base.css` yourself, usually in your layout. The integration does not inject it, so you can keep your own base styles instead.
- `colorScheme` (`light` or `dark`, default `dark`) picks the OG image colours.

### Server rendering

Elena components need `HTMLElement` when their modules load. The integration bundles `@grantcodes/ui` on the server and imports a DOM shim into each component module, so importing a component class in frontmatter works. The blocks and `Post` server-render the avatars, people and seeded hero shapes inside them; other components that draw their own markup (map, chat, pagination, split-bar, code-preview, …) render in the browser, with reserved space until then.

### OG Images

Bundled OG generation is enabled through the same `ui()` integration:

```javascript
ui({ theme: 'grantcodes', ogImages: true });
```

Set `ogImages: false`, or omit it, to disable generation completely; the integration then registers no OG build hooks and reads no OG assets.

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

Content blocks for CMS-driven pages, from `@grantcodes/astro/blocks`:

```astro
---
import { Hero, Cards, Cta } from '@grantcodes/astro/blocks';
---

<Hero title="Welcome" align="center" shape={{ corner: 'bottom-left', animated: true }} />
<Cards cards={[{ title: 'Garden', href: '/garden' }]} />
<Cta heading="Ready?" actions={[{ label: 'Sign up', href: '/signup' }]} variant="brand" />
```

Available blocks: `accordion`, `cards`, `countdown`, `cta`, `feature-list`, `gallery`, `hero`, `logo-cloud`, `map`, `media-text`, `newsletter`, `pricing`, `stats`, `testimonials`, `text`, plus `BlockRenderer`, which renders one block from data.

The block schemas (`blockSchema` and one per block) are also exported from `@grantcodes/astro/schemas`, which loads no components; import them from there in `content.config.ts`:

```ts
import { defineCollection, z } from 'astro:content';
import { blockSchema } from '@grantcodes/astro/schemas';

const pages = defineCollection({ schema: z.object({ blocks: z.array(blockSchema) }) });
```

### Sveltia CMS previews

`@grantcodes/astro/sveltia` previews block pages in Sveltia CMS as the `BlockRenderer` renders them, in your theme. Call it before `CMS.init()`:

```js
import CMS from '@sveltia/cms'
import { registerBlockPreviews } from '@grantcodes/astro/sveltia'

await registerBlockPreviews(CMS, { collection: 'pages', theme: 'grantcodes' })
CMS.init()
```

Pass `blocks: { type: preview }` to preview your own block types. The map, countdown, testimonial people and unseeded hero shapes show placeholders or nothing, as the preview runs no component scripts.

## Posts

`@grantcodes/astro/post` renders a microformats2 entry as a server-rendered card with every mf2 class in place:

```astro
---
import { Post } from '@grantcodes/astro/post';
---

<Post entry={entry} options={{ headingLevel: 1, sanitize }} />
```

Each section (`header`, `contexts`, `media`, `content`, `details`, `responses`, `footer`) can be replaced through the named slot of the same name, and `actions` goes in the card footer. `flat` drops the card frame. The `Entry*` section components are exported for composing your own layout.

## Architecture

When initialized, the integration:

1. Injects `@grantcodes/ui/styles/components.css`, and the theme stylesheet when `theme` is set, into every page, plus the `@grantcodes/ui/autoload` script unless `autoload` is `false`.
2. Adds Vite config: `ssr.noExternal: ['@grantcodes/ui']` and a transform that imports the DOM shim (`@elenajs/ssr/shim`) into every `@grantcodes/ui` component module on the server.
3. Warns when `astro.config.mjs` duplicates that config in `resolve.noExternal`.
4. Registers the OG image build hooks when `ogImages` is enabled.

## License

MIT
