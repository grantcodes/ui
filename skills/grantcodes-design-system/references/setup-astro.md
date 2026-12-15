# Astro setup

Use `@grantcodes/astro`, not the retired `@grantcodes/astro-blocks` or the older `@semantic-ui/astro-lit` integration. Check installed peers (this snapshot requires Astro ^7.0.0; Lit is no longer needed).

```js
import { defineConfig } from 'astro/config';
import ui from '@grantcodes/astro';

export default defineConfig({
  integrations: [ui({ theme: 'grantcodes' })],
});
```

The integration injects the component styles (`styles/components.css`) and the component autoloader (`@grantcodes/ui/autoload`) on every page, and sets `ssr.noExternal` plus a small Vite transform that gives Elena components a server `HTMLElement`. There is no renderer, hydration script or generated typing. Do not add duplicate manual config.

Only an explicit `theme` option injects the matching UI theme stylesheet. Bare `ui()` does not inject theme CSS. Import base.css yourself if you want global/native styles:

```astro
---
import '@grantcodes/ui/styles/base.css';
import { Hero, Cards } from '@grantcodes/astro/blocks';
---
<html lang="en" class="light">
  <body>
    <Hero title="Local projects" button="Browse" href="#projects" />
    <section id="projects" aria-label="Projects">
      <Cards cards={[{ title: 'Community garden', href: '/garden' }]} />
    </section>
  </body>
</html>
```

Without an explicit integration theme, import `@grantcodes/ui/styles/themes/grantcodes.css` manually. Theme and base CSS are distinct choices. `colorScheme` affects OG colour resolution, not the document's light/dark class.

## Tags and scripts

Write components as plain tags. The autoloader loads each tag's script, in its own chunk, on the pages that use it, so no page `<script>` is needed:

```astro
<grantcodes-button><a href="/about">About</a></grantcodes-button>
<grantcodes-dialog>
  <dialog id="settings" closedby="any">…</dialog>
</grantcodes-dialog>
```

A page script may set a tag's properties (`list.threads = …`) before the autoloader has defined the tag; the component keeps them once it loads.

With `ui({ autoload: false })`, register the tags yourself in a page `<script>` (`import '@grantcodes/ui/components/dialog/dialog.js'`).

A page script that sets a property on a tag (`map.markers = […]`) imports that tag's register file first: the autoloader may not have defined the tag yet.

Inside content passed to an Astro component's named slot (`<MyShell><grantcodes-popover slot="actions">…`), Astro 7.5 drops literal `slot="…"` attributes from nested native elements (`div`, `button`; custom elements keep theirs). Spread them (`<div {...{ slot: 'panel' }}>`) or move that markup into its own component.

The server does not render component markup for page tags: composites and CSS-only tags (button included) are your markup already, and a primitive shows its text child until its script runs. Blocks and the post renderer server-render their primitives through Elena SSR, so they arrive as real HTML. Importing a component class (`GrantCodesButton`) as an Astro component, and `client:*` directives on these tags, are no longer supported: the Lit renderer is gone.

Prefer static markup for content. Native links, forms and `<details>` work without JS; JS-dependent behaviour needs the tag's script, which the autoloader supplies. Blocks already make their own choices: MapEmbed and Countdown render in the browser, the others are server-rendered. Do not put `client:*` on the .astro block itself.

`.component.js` classes alone are not registration.

## Structured content and OG

Read [BlockRenderer and schemas](astro-renderer.md) for content collections and shape validation. Astro block object/array props are serialized internally. Do not stringify them yourself.

Optional OG generation: change the config to `ui({ theme: 'grantcodes', ogImages: true })`. It is off when omitted or false. A custom local logo and `titleTemplate` can be provided in `ogImages`; do not add the separate OG integration on top of it. Explicit invalid asset paths fail builds. Verify generated output in the consuming site's build.
