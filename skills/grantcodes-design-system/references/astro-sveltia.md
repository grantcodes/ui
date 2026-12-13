# Sveltia CMS previews

`@grantcodes/astro/sveltia` previews block pages in Sveltia CMS's editor as the `BlockRenderer` renders them, styled with the site's theme. Call it in the admin page's script before `CMS.init()`:

```astro
<script>
import CMS from '@sveltia/cms'
import { registerBlockPreviews } from '@grantcodes/astro/sveltia'

await registerBlockPreviews(CMS, { theme: 'grantcodes' })
CMS.init()
</script>
```

Options, all optional:

| Option | Default | Use |
| --- | --- | --- |
| `collection` | `'pages'` | the collection whose entries hold blocks |
| `field` | `'blocks'` | the entry field that holds the block list |
| `theme` | `'grantcodes'` | `grantcodes`, `grantina`, `todomap` or `wireframe` |
| `colorScheme` | `'light dark'` | the preview's `color-scheme` |
| `blocks` | `{}` | previews for a site's own block types, or replacements, keyed by `type` |

It needs Sveltia loaded first (it uses Sveltia's `window.html` and `window.marked`) and Vite to bundle it, for the `?inline` stylesheet imports.

A preview for a site's own block is a function of the block's data that returns HTM markup in React prop names (`className`, `htmlFor`). Put `data-key-path` on elements so clicking them in the preview focuses the field:

```ts
import type { BlockPreview } from '@grantcodes/astro/sveltia'

const form: BlockPreview = (block, { html, path }) => html`
  <form data-key-path=${path}><h2>${block.title}</h2></form>
`
await registerBlockPreviews(CMS, { blocks: { form } })
```

The preview runs no component scripts. Static markup shows as on the site; the map, countdown and testimonial people, which render in the browser, show a labelled placeholder. A block type with no preview shows a note. Each template is tested against its Astro block, so the markup stays the same.
