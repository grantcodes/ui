# @grantcodes/ui

Web components built with [Elena](https://elenajs.com), in light DOM, themed by `@grantcodes/style-dictionary` tokens. Consumers write native HTML inside the tags; components style it and add behaviour.

## Component kinds

Every component is one of three kinds. Pick the lightest that works.

- **CSS-only tag**: no JS needed to look right. Styling comes from `@scope` and attribute selectors, and any default role from `ElementInternals`, so nothing is added to the host. Examples: button, badge, container, card, the section blocks (cta, stats, pricing, …).
- **Composite**: the consumer writes all the markup (including every control and close button); JS only sets attributes on it (roles, ARIA, `id`s, `popover`, `hidden`, `tabindex`). A composite never inserts, moves or removes its children. Examples: dialog, dropdown, tabs, form-field, app-bar.
- **Primitive**: `render()` owns the inner markup, from props and the built-in `text`. Use it only when the component must own its DOM (map, chat, post, avatar). Pre-hydration CSS (`:scope:not([hydrated])`) gives the host the same box it will have once rendered.

Region markers are `slot="…"` attributes on the consumer's children, styled with `:scope > [slot=x]`. There are no `<slot>` elements, parts or controllers.

## Authoring rules

- **Elena's guidance is the source of truth.** Follow the project skills (`.agents/skills/elena-authoring`, `elena-styles`, `elena-tooling`) and the Elena MCP (`lookup-component`, `get-patterns`; the `review-component` prompt). Review a new component against them before calling it done.
- **One departure: no `all: unset` reset.** Components inherit the base styles (typography, colour scheme, focus ring) and set only what they change.
- **Native elements first.** A button is the consumer's `<button>` or `<a>` inside `grantcodes-button`, so every native attribute works (`type`, `form`, `commandfor`, `popovertarget`, `href`). Overlays use `popover`, `<dialog>` and invoker commands, so they open without JS where the platform allows.
- **Props** are one lowercase word (Elena maps a prop to the attribute of the same name) and never a reserved name (`text`, `title`, `hidden`, `id`, `lang`, `dir`, `slot`, `part`, `style`, `popover`, `role`). `test:cem` enforces both.
- **Primitives:**
  - With `static events`, define your own `focus`/`blur`/`click` that call `this.element`: Elena installs its forwarders by plain assignment, which test instrumentation turns into a global `focus` patch.
  - Leave `render()` without `@internal`, so the manifest (and the MCP) see a primitive.
  - Validate URLs before interpolating them (`html` escaping does not stop `javascript:`).
  - Elena only patches a re-render in place when the template strings match and every value is plain text or a whole attribute value; any nested template morphs the subtree, resetting `<details open>`, focus and nested components. Keep stateful parts out of the template (`lib/sync-children.ts`) or in one flat template, as chat, map and the composer do.
- **Known Elena bug:** 1.0.1 empties nested primitives when the parent re-renders (elena#7). A primitive whose `render()` contains another primitive calls `restoreNested(this)` (`src/lib/restore-nested.ts`) in `updated()`. Delete the helper once the fix (elena PR #8) ships.
- **Known Elena bug:** 1.0.1 lets class field defaults overwrite properties set before the tag was defined (lost with `@grantcodes/ui/autoload`). Components import `Elena` from `src/lib/elena.ts`, which keeps them; import it from `@elenajs/core` again once Elena does.

## Build

- Sources are TypeScript (`src/**/*.ts`). Relative imports keep the `.js` extension (`./dialog.js`) because `tsc` emits specifiers unchanged into `dist/`.
- `tsc` compiles with `useDefineForClassFields: true`: Elena reads prop defaults from real class fields.
- `pnpm build:lib` runs `cem` + `tsc` + `copy:assets` + `test:cem`. The CEM analyzer (with Elena's define/prop/tag plugins and `custom-element-jsx-integration`) writes `dist/custom-elements.json` and `dist/custom-elements.d.ts` (exported as `@grantcodes/ui/custom-elements` for React 19 typing); the Elena MCP and Storybook read them, so build before using either. `test:cem` checks published paths, declaration files, the JSX map and prop names.
- `@elenajs/bundler` is not used: it flattens nested sources to `dist/<basename>`.
- `pnpm cem` also writes `src/lib/component-loaders.ts` (a literal `import()` of each tag's register file, for `@grantcodes/ui/autoload`). Commit it; a register file must call `<Class>.define()` for the generator to find it.
- `src/chat/` (`@grantcodes/ui/chat`) must stay DOM-free so it runs on a server; `exports.test.ts` checks it loads without a DOM and bundles nothing else.

## Styles

- Component CSS is `@layer components { @scope (grantcodes-x) { … } }`, themed only through `--g-*` tokens (semantic or component tier, never `--g-ref-*`), and imported by `src/css/components.css`. A new component's CSS must be added there (the generator does it). Shared pieces live in `src/lib/styles/` (`panel.css` for card and dialog regions, `section.css` for the section blocks).
- Exports: `styles/all.css` (base + components; the default for consumers), `styles/base.css`, `styles/components.css`, `styles/themes/*`, and each component's CSS under `components/<name>/<name>.css`. JS never imports CSS.
- Layer order: `reset, base, utilities, components`. The global focus ring is in `reset` (`:where(*)`), so element and component styles can override its outline and transitions; `.focus-ring` (utilities) restores it.

## Tests

- Unit tests run as TypeScript under happy-dom: `pnpm test:unit`, or one file with `NODE_ENV=test node --import ./src/test-utils/register-js-to-ts.mjs --test <file>`. Import `test-utils` before a component so `HTMLElement` exists. happy-dom has no global `getComputedStyle`/`matchMedia`/`Node`; use `window.getComputedStyle` and `node.TEXT_NODE`. Lit leaves comment markers among children, so check for text by `nodeType`, not each child's `textContent`.
- happy-dom ignores `:focus-visible` and DOMPurify does not sanitise correctly under it; test focus, keyboard and sanitising in story play functions (Chromium via `pnpm test:storybook`, which runs every story file).
- Stories pass a primitive's content as a property (`.text=${…}`), never as a Lit child: Elena replaces the children. Story export names must be unique across all story files. `lit` is a dev dependency for stories only.
- `pnpm test:storybook` runs every story under `prefers-reduced-motion: reduce`; tag a story `motion` to run it again with motion allowed (the `storybook-motion` project), and branch its play function on `matchMedia`.
- `pnpm test:storybook` needs built tokens (`pnpm build:style-dictionary`) and Playwright's Chromium (`pnpm exec playwright install chromium`).

## Browser Support

- **Target: Baseline newly available.** The library ships modern CSS and platform APIs first (`oklch()`, `color-mix()`, `:has()`, `@scope`, container queries, anchor positioning, `::details-content`, `allow-discrete`, `popover`/`closedby`, invoker commands, `appearance: base-select`).
- **No polyfills, no dependencies for platform gaps.** Never add a package, plugin or transform so a modern feature works in an older engine.
- **Feature-detect, then degrade.** Guard CSS with `@supports` and JS with an `in`/`typeof` check, and keep a usable path without the feature.
- **Motion and contrast count as support.** Every animation carries a `prefers-reduced-motion` guard; focus styles carry a `prefers-contrast: more` variant.
- **No half-working fallbacks.** If a feature has no usable fallback, gate the whole behaviour behind the guard and leave the previous behaviour in place.
- Known `@scope` bugs, accepted: attribute selectors in Firefox 148 (fixed in 149), inputs and textareas in Safari 26.3 (fixed in 26.4). Form-control styling stays in base CSS.

## Terminology

| Term | Meaning | Do not call it |
|------|---------|----------------|
| component | A `grantcodes-*` custom element and its file set | widget, control, atom/molecule, element |
| CSS-only tag | A component that needs no JS to look right | static component |
| composite | A component that enhances markup the consumer writes | wrapper, container component |
| primitive | A component whose `render()` owns its markup | atom, leaf |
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
// or: import '@grantcodes/ui/autoload'; // loads each tag's chunk when it appears
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/styles/themes/grantcodes.css';
```

```html
<grantcodes-button variant="outline"><button type="submit">Save</button></grantcodes-button>
<grantcodes-form-field>
  <label>Email</label>
  <input type="email" name="email" />
  <p slot="error">Enter a valid email address.</p>
</grantcodes-form-field>
```

## Server rendering

- CSS-only tags and composites render as plain HTML; nothing runs on the server.
- Primitives render on the client, with pre-hydration CSS until then. `@grantcodes/astro` expands some of them on the server with `@elenajs/ssr` (see `packages/astro/AGENTS.md`); pass a server-rendered primitive's body copy as the `text` attribute, not a child.
- When a primitive's markup must exist without JS (SEO, no-JS pages), first try making it a CSS-only tag or composite with region markers; add `renderTag` or an Astro wrapper only for markup the consumer cannot write (initials, generated SVG).
- Component modules extend `HTMLElement` when they load: on a server, load them after a DOM shim (`@elenajs/ssr/shim`).

## Theming

Load one theme after the styles. Components use semantic tokens such as:

- `--g-color-background-default`, `-subtle`, `-strong`, `-primary` - Surfaces
- `--g-color-content-default`, `-subtle`, `-primary`, `-knockout` - Text
- `--g-color-border-subtle`, `-default`, `-strong` - Border weights
- `--g-color-{background,content}-utility-{error,warning,success,info}` - Status colours
- `--g-border-radius-md`, `--g-box-shadow-sm`, `--g-box-shadow-lg`

There is no `--g-theme-*` prefix. Tokens are defined in `packages/style-dictionary/tokens/`; `packages/style-dictionary/demo.html` shows a theme's semantic tokens.

## Development

```bash
pnpm dev             # CEM, then Storybook
pnpm build:lib       # Build dist/ (CEM + tsc + CSS copy + manifest checks)
pnpm watch           # Rebuild dist/ on change
pnpm test            # Build, lint, type tests and unit tests
pnpm test:storybook  # Every story's play function in Chromium
pnpm generate        # Scaffold an Elena component (plop)
pnpm fix:lint        # Fix linting issues
```

## Adding a component

1. `pnpm generate` scaffolds `src/components/<name>/` (index, component file, register file, CSS, test, stories) as a composite and adds its CSS to `src/css/components.css`.
2. Make it CSS-only if it needs no behaviour; make it a primitive only if it must own its markup (add `render()` and pre-hydration CSS).
3. Export it from `src/main.ts`, run `pnpm cem`, and check it with the MCP `lookup-component`.
4. Update `skills/grantcodes-design-system/` (see the root `AGENTS.md`).
