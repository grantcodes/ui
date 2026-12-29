# Tokens, themes, and colour scheme

Use tokens alone when no component is needed. Four themes exist: `grantcodes` (Greycliff), `todomap` (Allo), `wireframe` (system fonts), and `grantina` (Albert Sans, Vidaloka, Pinyon Script).

## Tokens only

```css
@import '@grantcodes/style-dictionary/grantcodes/css';
@import '@grantcodes/style-dictionary/assets/fonts/greycliff';

:root { color-scheme: light dark; }
.brand-surface {
  background: var(--g-color-background-default);
  color: var(--g-color-content-default);
  border: 1px solid var(--g-color-border-default);
  padding: var(--g-spacing-lg);
  border-radius: var(--g-border-radius-md);
  font: var(--g-typography-body-font);
}
```

Replace the theme segment to use another theme. Do not import all themes together: each defines root tokens, so later CSS wins. Font entrypoints are `@grantcodes/style-dictionary/assets/fonts/greycliff`, `.../allo` (todomap; `.../quicksand` remains for older setups), and `.../grantina`; wireframe needs none. Font loading is separate from token definitions.

Each theme exports `/<theme>/css` (tokens), `/<theme>/css/theme` (generated component theme rules), `/<theme>/js` (named constants), and `/<theme>/json` (token data). These suffixes belong to `@grantcodes/style-dictionary`, not UI. JS values can be CSS expressions such as `light-dark(...)`, not pre-resolved browser colours.

```js
import { GColorContentDefault } from '@grantcodes/style-dictionary/grantcodes/js';
import tokens from '@grantcodes/style-dictionary/grantcodes/json' with { type: 'json' };
```

JSON import-attribute support depends on the consumer toolchain; neither import requires UI or Astro.

## UI styles

```js
import '@grantcodes/ui/styles/themes/grantcodes.css';
import '@grantcodes/ui/styles/all.css';
```

`all.css` is `base.css` plus `components.css`, the styles of the light-DOM components, in the layer order `reset, base, utilities, components`. Import `base.css` alone only if you use no light-DOM component. The UI theme bundles that theme's token CSS, generated component theme rules, and fonts. Base CSS separately adds reset (including zero-specificity `max-inline-size: 100%` on img/picture/video/canvas/svg and `block-size: auto` on img/video/canvas, so media never overflows its container), typography, native element styles (a single `select` uses `appearance: none` with the library chevron; `select[multiple]` keeps its native list box), utilities (`.screen-reader-text` hides text visually but keeps it announced, and shows it while focused for skip links), and view-transition styles (used by Notice). Import one theme at the app boundary, not repeatedly in every component.

A **theme** is a token set; **colour scheme** is light/dark within it. Base CSS defines `.light` and `.dark`; otherwise set `color-scheme` explicitly. In Astro, `ui({ colorScheme: 'light' })` resolves OG defaults; it does not set your document class or CSS colour scheme.

## Overrides

Prefer semantic roles for the surface, then component tokens for narrower changes:

```css
.checkout {
  --g-color-background-default: #fff;
  --g-color-content-default: #17212b;
}
grantcodes-button-group {
  --g-button-group-gap: var(--g-spacing-lg);
}
grantcodes-popover {
  --g-popover-max-inline-size: 24rem;
}
```

`--g-color-background-tint-hover` and `-active` are the hover and pressed fills for buttons and links with no resting background (ghost and outline buttons, menu toggle, nav links, list row links, chat thread links, dropdown menu items). They tint from `currentColor` where they are used, so use them on an element whose text colour is the tint you want.

Choose paired foreground/background roles and check contrast in both schemes. Scoped semantic overrides inherit into descendants. Generated theme rules may set component tokens on hosts, so put targeted component overrides on that host after theme CSS. Token-authoring layer restrictions are maintainer rules; consumer overrides may supply their own brand values.

Use the actual hooks listed in each family guide. Components are light DOM, so your CSS reaches the markup you write inside them as usual; a primitive's rendered internal classes are not an API, and there are no `::part()`s. Never infer a token from a component name. `--g-ref-*` is the primitive/reference layer, not a consumer component styling API; `--g-theme-*` is obsolete.
