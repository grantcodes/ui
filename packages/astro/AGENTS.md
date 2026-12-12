# @grantcodes/astro

Zero-config Astro integration that wires server rendering, the `@grantcodes/ui` styles and the OG-image hooks into one `ui()` integration. It is moving from Lit SSR to Elena with `@grantcodes/ui` (see `packages/ui/AGENTS.md`); the Lit renderer stays until the last Lit component is gone.

## Structure

```text
src/
├── index.ts        # the ui() integration: renderer registration, Elena shim, component CSS and theme injection, OG hooks
├── elena-ssr.ts    # renderElena/renderTag: expand Elena primitives with @elenajs/ssr
├── elena-shim.ts   # HTMLElement shim injected into every server page
├── blocks.ts       # re-exports the content blocks (`@grantcodes/astro/blocks`)
├── blocks/         # .astro content blocks (accordion, hero, gallery, …) + schemas/
├── ssr/            # Lit SSR renderer and SSR constructor diagnostics
├── og-images.ts    # integration-managed OG image options and build hooks
├── themes.ts       # theme name + colour scheme → stylesheet import
├── vite-config.ts  # shared Vite config (ssr.noExternal, CSS import attributes)
├── generated/      # generated typings — never edit by hand
client/entry.ts     # client entrypoint for the renderer (hydration)
shims/              # hydration-support and the server shim
scripts/            # generate-astro-typings-from-cem.ts (runs on pretest)
test/               # node:test smoke / SSR / typings / OG tests
```

## What does NOT belong here

- Component classes, styles and tokens — those are `@grantcodes/ui` and `@grantcodes/style-dictionary`.
- App pages, content and `astro.config.mjs` — those are `apps/astro`.
- `src/generated/*`: change `scripts/generate-astro-typings-from-cem.ts` and regenerate instead.
- The retired standalone `@grantcodes/astro-blocks` package — `MIGRATION.md` explains what replaced it.

## Where to look next

- Moving off `@semantic-ui/astro-lit` or the standalone blocks package: `MIGRATION.md`.
- What this package guarantees: `COMPATIBILITY.md`, `CHECKLIST.md`, `README.md`.
- Satori/OG font and SVG constraints: `AGENT_LESSONS.md` at the repo root.

## Conventions

- Blocks built on an Elena primitive output `renderTag(tag, props)` through `<Fragment set:html>`; blocks built on a composite write its markup. Pass body copy as the `text` prop: after hydration the client reads `text` from the attribute, while a text child would also pick up rendered headings and labels.
- A component class must be registered in `elena-ssr.ts` before `renderElena` can expand it. `@elenajs/ssr` is pinned to an exact version (`elena-ssr.test.js` checks), and its only failure mode is a warning plus an unexpanded tag, so tests treat Elena warnings as failures.
- Test fixtures that copy `src/` into a temp directory need `@elenajs/ssr` and `htmlparser2` symlinked into the fixture's `node_modules`.
- Tests are plain `.js` files run by `tsx --test`; a new test file must be added to the `test` script in `package.json` or it will not run.
- `pretest` regenerates `src/generated/ui-component-props.d.ts` from the CEM — keep the generator and the committed output in sync.
