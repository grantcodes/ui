# @grantcodes/ui

A personal web components library built with [Elena](https://elenajs.com) light-DOM components, with a custom design system and theming.

## Migration state

The library is moving from Lit (shadow DOM) to Elena (light DOM) in one major release; `.planning/ELENA-MIGRATION-PLAN.md` holds the plan, the tag-by-tag contract and the spike findings. Until every component has moved, Lit and Elena components live side by side:

- Still Lit (groups 3 and 4): avatar, chat-*, code-preview, countdown, feature-list, logo-cloud, map, newsletter, pagination, person, post, pricing, shape, split-bar, stats, testimonials. Everything else is Elena.
- Component CSS lives in the document, so it does not reach a Lit shadow root. A Lit component that renders an Elena tag adopts that tag's CSS in its `static styles` (marked "Until this component moves to Elena"); remove the import when the host migrates.
- An Elena primitive inside a Lit template must not get Lit-managed children, and nothing may reach into its old shadow root: those hosts (chat-thread, post-content) break until they migrate.
- The CEM config keeps `litelement: true` until the last Lit component is gone; it also hides `render()` from the manifest.
- A primitive whose `render()` contains another Elena primitive calls `restoreNested(this)` (`src/lib/restore-nested.ts`) in `updated()`: Elena 1.0.1 empties nested primitives when the parent re-renders (elena#7). Delete the helper once the fix ships.

## Authoring rules

- **Elena's guidance is the source of truth.** Follow the project skills (`.agents/skills/elena-authoring`, `elena-styles`, `elena-tooling`) and the Elena MCP (`lookup-component`, `get-patterns`, `review-component`). Run `review-component` on a component before calling it done.
- **One departure: no `all: unset` reset**, on primitives or composites. Components inherit the base styles (typography, colour scheme, focus ring) and set only what they change.
- **Pick the shape from the plan's tag table:** a CSS-only tag (no JS needed to look right), a composite (consumer writes the markup; JS only sets attributes on it, never inserts, moves or removes children), or a primitive (`render()` owns the markup; content comes from props and `text`).
- **Props** are one lowercase word (Elena maps a prop to the attribute of the same name) and never a reserved name (`text`, `title`, `align`, `hidden`, `id`, …). `test:cem` enforces both.
- **Primitives:**
  - Pre-hydration CSS (`:scope:not([hydrated])`) gives the host the same box as the rendered control; a play test should measure it.
  - With `static events`, define your own `focus`/`blur`/`click` that call `this.element`: Elena installs its forwarders by plain assignment, which test instrumentation turns into a global `focus` patch.
  - Leave `render()` without `@internal`, so the manifest (and the MCP) see a primitive.
  - Validate URLs before interpolating them (`html` escaping does not stop `javascript:`).
- **Region markers** are `slot="…"` attributes on consumer children, styled with `:scope > [slot=x]`. There are no `<slot>`s, parts or controllers.

## Build

- Sources are TypeScript (`src/**/*.ts`). Relative imports keep the `.js` extension (`./dialog.js`) because `tsc` emits specifiers unchanged into `dist/`.
- `tsc` compiles with `useDefineForClassFields: true`: Elena reads prop defaults from real class fields.
- `pnpm build:lib` runs `cem` + `tsc` + `copy:assets` + `test:cem`. The CEM analyzer (with Elena's define/prop/tag plugins and `custom-element-jsx-integration`) writes `dist/custom-elements.json` and `dist/custom-elements.d.ts`; the Elena MCP and Storybook read them, so build before using either. `test:cem` checks published paths, declaration files, the JSX map and Elena prop names.
- `@elenajs/bundler` is not used: it flattens nested sources to `dist/<basename>`.
- `pnpm dev` / `pnpm storybook` generate the CEM before starting Storybook. `pnpm watch` runs the CEM, TypeScript and asset watchers together.
- `src/chat/` (`@grantcodes/ui/chat`) must stay DOM-free so it runs on a server; `exports.test.ts` checks it loads without a DOM and bundles nothing else.

## Styles

- Component CSS is `@scope (grantcodes-x) { … }`, themed only through `--g-*` tokens, and imported into the `components` layer by `src/css/components.css`. A new component's CSS must be added there (the generator does it).
- Exports: `styles/all.css` (base layers + components; the default for consumers), `styles/components.css`, `styles/base.css`, `styles/themes/*`, and each component's CSS under `components/<name>/<name>.css`. JS never imports CSS.
- Layer order: `reset, base, utilities, components`.

## Tests

- Unit tests run as TypeScript under happy-dom: `NODE_ENV=test node --import ./src/test-utils/register-js-to-ts.mjs --import @lit-labs/ssr-dom-shim/register-css-hook.js --test --test-concurrency=1 'src/**/*.test.ts'`. Import `test-utils` before a component so `HTMLElement` exists.
- happy-dom ignores `:focus-visible` heuristics and DOMPurify does not sanitise correctly under it; test focus and sanitising in story play functions (Chromium via `test:storybook`).
- Stories pass a primitive's content as a property (`.text=${…}`), never as a Lit child: Elena replaces the children and Lit loses its markers. `@wc-toolkit/storybook-helpers` still provides `args`/`argTypes` from the manifest.
- `pnpm test:storybook` needs built tokens: run `pnpm build:style-dictionary` first in a fresh worktree; without them layout play tests fail with 0px padding.

## Browser Support

- **Target: Baseline newly available.** The library ships modern CSS and platform APIs first (`oklch()`, `color-mix()`, `:has()`, `@scope`, container queries, anchor positioning, `::details-content`, `allow-discrete`, `popover`/`closedby`, invoker commands).
- **No polyfills, no dependencies for platform gaps.** Never add a package, plugin or transform so a modern feature works in an older engine.
- **Feature-detect, then degrade.** Guard CSS with `@supports` and JS with an `in`/`typeof` check, and keep a usable path without the feature.
- **Motion and contrast count as support.** Every animation carries a `prefers-reduced-motion: reduce` guard; focus styles carry a `prefers-contrast: more` variant.
- **No half-working fallbacks.** If a feature has no usable fallback, gate the whole behaviour behind the guard and leave the previous behaviour in place.
- Known `@scope` bugs, accepted: attribute selectors in Firefox 148 (fixed in 149), inputs and textareas in Safari 26.3 (fixed in 26.4). Form-control styling stays in base CSS.

## Terminology

| Term | Meaning | Do not call it |
|------|---------|----------------|
| component | A `grantcodes-*` custom element and its file set | widget, control, atom/molecule, element |
| primitive | A component whose `render()` owns its markup | atom, leaf |
| composite | A component that enhances markup the consumer writes | wrapper, container component |
| CSS-only tag | A component that needs no JS to look right | static component |
| region marker | A `slot="…"` attribute marking a consumer child's region | slot (there is no `<slot>`), placeholder |
| control | A native form element (`input`, `select`, `textarea`) | component, field |
| unit | One workspace package or app (`packages/*`, `apps/*`) | project, module, sub-package |
| token | A design value generated by `@grantcodes/style-dictionary`, at ref, semantic or component tier | variable, CSS var, theme variable |
| theme | One token set: `grantcodes`, `wireframe`, `todomap`, `grantina` | skin, palette, mode |
| colour scheme | The light/dark axis (`color-scheme`, the `.light`/`.dark` classes in `css/reset.css`) | theme, mode, dark mode |
| override hook | A declared token consumers may depend on | extension point, escape hatch |
| register file | `<name>.ts` — imports the class and calls `.define()` | entry, index, loader, bootstrap |
| component file | `<name>.component.ts` — the class, no side effects | implementation, source, model |
| stories file | `<name>.stories.ts` — Storybook stories | docs file, demo, example |

## Using Components

```js
import '@grantcodes/ui'; // registers every tag
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/styles/themes/grantcodes.css';
```

```html
<grantcodes-button variant="outline">Save</grantcodes-button>
<grantcodes-form-field>
  <label>Email</label>
  <input type="email" name="email" />
  <p slot="error">Enter a valid email address.</p>
</grantcodes-form-field>
```

## Server rendering

- Composites and CSS-only tags render as plain HTML; nothing runs on the server.
- Primitives render on the client, with pre-hydration CSS until then. `@grantcodes/astro` expands them on the server with `@elenajs/ssr` (see `packages/astro/AGENTS.md`); pass a server-rendered primitive's body copy as the `text` attribute, not a child.
- Component modules extend `HTMLElement` when they load: on a server, load them after a DOM shim (`@elenajs/ssr/shim`).

## Theming

```js
import '@grantcodes/ui/styles/themes/grantcodes.css';
```

- `--g-color-background-default` - Main surface (cards, app bar)
- `--g-color-background-subtle` - Page background and quiet fills
- `--g-color-background-strong` - Highest-contrast surface (white in light, near-black in dark)
- `--g-color-background-brand` - Brand background
- `--g-color-content-default` - Main text color
- `--g-color-content-secondary` - Secondary text
- `--g-color-border-subtle`, `-default`, `-strong` - Border weights
- `--g-border-radius-md` - Medium border radius
- `--g-box-shadow-sm`, `--g-box-shadow-lg` - Shadow utilities

- **No `--g-theme-*` prefix.** All semantic and component variables use plain `--g-*` names.
- **No direct ref variables in component CSS.** Use semantic or component-level tokens (e.g. `--g-color-content-default`, not `--g-ref-color-neutral-900`).

See `CSS_VARIABLES.md` for the complete reference. Tokens are defined in `packages/style-dictionary/tokens/`.

## Development

```bash
pnpm dev          # Start Storybook
pnpm build:lib    # Build dist/ (CEM + tsc + CSS copy + manifest checks)
pnpm watch        # Rebuild dist/ on change
pnpm test         # Build, lint and run unit tests
pnpm generate     # Scaffold an Elena component (plop)
pnpm fix:lint     # Fix linting issues
```

## Adding a component

1. `pnpm generate` scaffolds `src/components/<name>/` (index, component file, register file, CSS, test, stories) as a composite and adds its CSS to `src/css/components.css`.
2. Turn it into a primitive only if it must own its markup: add `render()` and pre-hydration CSS.
3. Export it from `src/main.ts`, run `pnpm cem`, and check it with the MCP `lookup-component` and `review-component`.
4. Update `skills/grantcodes-design-system/` (see the root `AGENTS.md`).
