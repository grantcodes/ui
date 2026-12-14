# Durable agent lessons

Confirmed lessons for this monorepo. Read this before non-trivial work in an area you have not touched before.

Add a lesson once it has held across two separate tasks or a code review.

## Elena components

- Elena 1.0.1 empties a nested primitive when its parent re-renders (elena#7). Parents call `restoreNested(this)` in `updated()` until the upstream fix ships; without it, avatars inside a person or post vanished on the second render.
- A re-render only patches in place when the template strings match and each value is plain text or a whole attribute; a nested template morphs the subtree and resets `<details open>`, focus and nested components. Keep stateful children out of `render()` (`lib/sync-children.ts`), as chat and map do.
- Elena reflects defaults (a `variant` default shows up as `variant="solid"` on the host) and keeps a JSON string set as a property as a string: pass arrays and objects as properties in stories, React and tests.
- A primitive with `static events` must define its own `focus`/`blur`/`click`: Elena installs its forwarders by assignment, and Storybook's instrumentation turned that into a global `focus` patch.
- Elena maps a prop to the attribute of the same name with no camelCase conversion, so props are one lowercase word; `text` is built in and never declared.

## Tokens and theming

- Token layers are strict: `01-ref` holds every raw value, and `02-semantic`/`03-components` may only reference `{ref.*}` or their own layer. Adding a raw colour anywhere else breaks the boundary (`packages/style-dictionary/AGENTS.md` has the details).
- Core and theme files may define the same primitive on purpose (grantina's `ref.color.blue`/`yellow` collide with core's flattened utility colours); resolution is by source order and the theme wins. That is intended, not a bug.
- Known baselines, not regressions: ~41 style-dictionary token collisions and ~260 Biome lint warnings in `packages/ui` already exist in the tree. Compare against the baseline instead of reporting them as new.

## Astro and SSR

- Starlight tracks Astro's peer range — upgrade both in the same commit (Starlight v0.41+ requires Astro 7).
- Astro 7 changed `compressHTML`'s default to `'jsx'`; `apps/astro` sets `compressHTML: true` explicitly to keep the v6 whitespace behaviour.
- Starlight's sidebar `autogenerate` must be wrapped as `items: [{ autogenerate: {…} }]`.
- Elena classes extend `HTMLElement` when their module loads, and Vite can load a component chunk before any page-level import, so `@grantcodes/astro` injects the `@elenajs/ssr/shim` import into every UI component module, not once per page.
- `@elenajs/ssr` does not expand a component inside another component's render output, and only warns when a `render()` throws; `renderElena` re-expands hydrated hosts and tests treat Elena warnings as failures.
- Importing `@grantcodes/astro/blocks` from `content.config.ts` loads components and breaks content loading in `astro dev` ("Cannot read properties of undefined (reading 'get')"); import schemas from `@grantcodes/astro/schemas`.
- Under `scopedStyleStrategy: 'where'` or `'class'`, Astro passes its `astro-*` class to child components through the `class` prop; a component that uses `class` for its own default (Post's `h-entry`) must keep that default when only scoping classes arrive.

## OG images (Satori)

- Fonts must be read as concrete buffers: a theme token name does not resolve to a font file, so pair token defaults with explicit bundled file mappings.
- Satori does not resolve CSS custom properties, so an SVG logo using `currentColor` renders incorrectly.
- Decode HTML entities before handing text to Satori (the current decoder covers named entities and `&#39;`).
- A missing `logo`/`favicon` falls back silently and the build still succeeds.

## CMS (Sveltia)

- `config.yml` drifts from the Astro block schemas (10 of 16 block types were once missing); when a block's props change, update its schema, the CMS fields and its Sveltia template together. Sveltia's GitHub backend resolves paths from the repo root (`apps/astro/...`).
- Never import a component library into a preview template: the CMS supplies its own React and an HTM tag bound to it (`window.h`, `window.html`), and a second React breaks hooks. `@grantcodes/astro/sveltia` writes the same markup as the blocks with Sveltia's `html`.
- Preview markup is unit-tested against the Astro blocks (`test/sveltia.test.js`); the preview pane, its styles and CMS login still need a manual check in a signed-in `/admin`.

## Tooling

- pnpm 11 defaults `minimumReleaseAge` to 24h; `pnpm-workspace.yaml` sets `minimumReleaseAge: 1440` to keep resolution fast.
- `lucide-static` is a runtime dependency of `@grantcodes/ui` (imported by the icon and feature-list components) — it belongs in `dependencies`.
- `marked` v18 `parse()` is async by default; the sync API needs `{ async: false }`.
- Biome's `migrate --write` renames rules mechanically, but promoted nursery rules need a lint-baseline comparison afterwards.
