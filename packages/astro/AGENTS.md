# @grantcodes/astro

Astro integration for `@grantcodes/ui`'s Elena light-DOM components: one `ui()` that injects the component styles, theme and autoloader, makes component modules load on the server, and adds OG images. It also ships content blocks, schemas, the mf2 post renderer and Sveltia CMS previews. There is no renderer: components are plain tags in templates (see `packages/ui/AGENTS.md` for the component kinds).

## Structure

```text
src/
├── index.ts        # ui(): component CSS, theme and autoloader injection, Vite config, OG hooks
├── vite-config.ts  # ssr.noExternal and elenaShim(): imports elena-shim.ts into each UI component module on the server
├── elena-shim.ts   # @elenajs/ssr/shim, so HTMLElement exists when Elena classes load
├── elena-ssr.ts    # renderElena/renderTag: expand a primitive to its markup on the server
├── blocks.ts       # `@grantcodes/astro/blocks`
├── blocks/         # .astro content blocks, renderer.astro, blocks.css, helpers.ts, schemas/ (`./schemas`)
├── post.ts, post/  # `@grantcodes/astro/post`: Post and the Entry* sections
├── sveltia/        # `@grantcodes/astro/sveltia`: CMS preview templates mirroring the blocks
├── og-images.ts    # integration-managed OG image options and build hooks
└── themes.ts       # theme name + colour scheme → stylesheet import and OG defaults
test/               # node:test: package contents, tarball smoke, OG, blocks, SSR, post, sveltia
```

## What does NOT belong here

- Component classes, styles and tokens — those are `@grantcodes/ui` and `@grantcodes/style-dictionary`.
- App pages, content and `astro.config.mjs` — those are `apps/astro`.
- A Lit or other framework renderer, `client:*` hydration or constructor typings: tags render as HTML and register through `@grantcodes/ui/autoload`.

## Where to look next

- Upgrading consumers: `MIGRATION.md`. Guarantees: `COMPATIBILITY.md`, `CHECKLIST.md`, `README.md`.
- Satori/OG font and SVG constraints: `AGENT_LESSONS.md` at the repo root.

## Conventions

- **Blocks import what they need.** A block that needs a component's script imports its register file, so it also works with `autoload: false`.
- **Blocks write HTML.** A block writes the tag and the consumer-style markup inside it, exactly as a hand-written page would (`<grantcodes-cta><h2>…</h2><p>…</p>…</grantcodes-cta>`). Only primitives that must render on the server go through `renderTag(tag, props)` in `<Fragment set:html>` (avatar and person in testimonials and posts, a seeded hero shape). Pass a server-rendered primitive's body copy as the `text` prop.
- **Every block change touches its Sveltia template.** `src/sveltia/templates.ts` mirrors each block in HTM with React prop names; `test/sveltia.test.js` renders both from the same data and fails when they drift. Shared logic (`safeHref`, `iconSvg`) lives in `blocks/helpers.ts`, shared layout CSS in `blocks/blocks.css` (`block-*` classes), so both sides use one copy.
- **Schemas** live in `blocks/schemas/` and load no components, so `content.config.ts` can import them; renames in a block's props go in its schema and the starter's CMS config (`apps/astro/public/admin/config.yml`) too.
- **Server rendering:** a class must be registered in `elena-ssr.ts` before `renderElena` can expand it. `@elenajs/ssr` is pinned to an exact version (`elena-ssr.test.js` checks), and its only failure mode is a warning plus an unexpanded tag, so tests treat Elena warnings as failures. `ssr()` does not expand components inside another's render output; `renderElena` re-expands hydrated hosts.
- **`Post`** writes the mf2 markup itself (every class in light DOM for parsers); `grantcodes-post` only adds collapse in the browser. A caller's `class` replaces `h-entry` only when it is not an Astro scoping class (`astro-*`).
- **Tests** are plain `.js` files run by `tsx --test`; add a new file to the `test` script or it will not run. Fixtures that build a site use `test/astro-fixture.js` (`buildPage`), which links the workspace packages into a temp directory. The smoke test packs the units and builds a consumer outside the workspace.
