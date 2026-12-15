# Migrating from 1.x to 2.0

2.0 follows `@grantcodes/ui` 5.0, whose components are now light-DOM [Elena](https://elenajs.com) custom elements (see the UI package's MIGRATION.md for tag changes). There is no Lit renderer any more: components are plain tags in your templates, and the blocks write ordinary HTML.

## Dependencies

- Upgrade `@grantcodes/astro` to 2.x and `@grantcodes/ui` to 5.x together.
- Remove `lit` (and `@lit-labs/*`) unless your own code uses it.
- Astro `^7.0.0` is still the only peer dependency.

## Config

`ui()` keeps its options (`theme`, `colorScheme`, `ogImages`). Remove anything you added for the Lit renderer:

- `client:*` directives on `@grantcodes/ui` components, and `client:only="lit"`.
- Imports of `@grantcodes/astro/client`, `@grantcodes/astro/server` and `@grantcodes/astro/hydration-support` (removed).
- `@grantcodes/ui/vite-plugin` / `cssImportAttributes()` in your Vite config.

The integration now injects `@grantcodes/ui/styles/components.css` on every page (plus the theme when `theme` is set). Keep importing `@grantcodes/ui/styles/base.css` in your layout.

## Components in pages

| 1.x | 2.0 |
| --- | --- |
| `import { GrantCodesButton } from '@grantcodes/ui/components/button/button.js'` then `<GrantCodesButton variant="primary">Go</GrantCodesButton>` | `<grantcodes-button><a href="/go">Go</a></grantcodes-button>`; a lowercase tag with your own native element inside |
| Constructors server-rendered with Declarative Shadow DOM | Tags render as plain HTML; `ui()` loads each tag's script on the pages that use it (`autoload: false` to register them yourself in a page `<script>`) |
| Generated constructor typings | Not needed; tags are plain HTML |

CSS-only tags (button, card, container, badge, the section blocks) need no script.

The autoloader loads a tag's script after your page scripts may have run. A script that sets a property on a tag (`map.markers = […]`) imports that tag's register file first (`import '@grantcodes/ui/components/map/map.js'`), so the element is defined before the property is set.

Inside content you pass to an Astro component's named slot (directly or forwarded), Astro 7.5 drops a literal `slot="…"` from nested native elements (`div`, `button`, …), in dev and build. Custom elements (`grantcodes-button`) keep it:

```astro
<MyShell>
  <grantcodes-popover slot="actions">
    <grantcodes-button slot="trigger"><button>Filters</button></grantcodes-button>
    <div {...{ slot: 'panel' }}><MyForm /></div> <!-- a literal slot="panel" here is dropped -->
  </grantcodes-popover>
</MyShell>
```

Spread the attribute on native elements, as above, or move the markup into its own component.

## Blocks

Props and schema fields renamed to match the UI tags (`title` is reserved on HTML elements):

| Block | 1.x | 2.0 |
| --- | --- | --- |
| `Hero` | `center` | `align="start\|center"`; new optional `shape` (`{ corner, seed, animated }`) |
| `Cta` | `title`, `primaryAction`, `secondaryAction`, `align="left"` | `heading`, `actions` (`[{ label, href }]`, first is the primary button), `align="start"` |
| `FeatureList`, `LogoCloud`, `Pricing`, `Stats`, `Testimonials` | `title` | `heading` |
| `Newsletter` | `title`, `buttonLabel` | `heading`, `button` |
| `Gallery` | `marquee` | Removed; `filmstrip` scrolls instead |

Content collections must update their data the same way (`title:` → `heading:` on those blocks, `center: true` → `align: center` on heroes). Import the schemas from the new `@grantcodes/astro/schemas` in `content.config.ts`: importing `@grantcodes/astro/blocks` there loads components and breaks content loading in `astro dev`.

The text, accordion, gallery and cards blocks share one stylesheet; their wrapper classes are now `block-text`, `block-accordion`, `block-gallery` and `block-cards` (`.text-block`, `.accordion`, `.gallery`, `.cards` before). Update any CSS that targeted the old names.

## Posts

`@grantcodes/astro/post` keeps `Post` and the `Entry*` sections, their slots and function options (`sanitize`, `formatDate`, `categoryHref`). The output is now light-DOM markup inside `grantcodes-post`, which only adds the Show more toggle in the browser.

- New `flat` prop drops the card frame.
- Passing `class` to `Post` replaces the `h-entry` root class (for citations); a page's own scoped-style class no longer does.

## New in 2.0

- `@grantcodes/astro/schemas`: the block schemas without the components.
- `@grantcodes/astro/sveltia`: `registerBlockPreviews(CMS, options)` for Sveltia CMS previews.
- Hero `shape` for background topography.

## From `@semantic-ui/astro-lit` or `@grantcodes/astro-blocks`

Remove both packages and any manual Lit SSR or Vite wiring, install `@grantcodes/astro`, add `ui()` to `integrations`, and import blocks from `@grantcodes/astro/blocks`. Then follow the steps above.
