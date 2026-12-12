# Signatures: divider, Blob and Shape

Three signatures carry the grant.codes look. The divider is plain CSS from `base.css`; the blob crop and the topography background are the Blob and Shape components, generated fresh on every load. The theme sets colours and a few details.

| Theme | `<hr>` divider | Blob | Shape |
| --- | --- | --- | --- |
| grantcodes | wavy squiggle | blob | topography, filled teal tints |
| grantina | hairline with a diamond | blob | topography, faint filled blue tints |
| todomap | wavy squiggle | blob | topography as outlined contours |
| wireframe | plain 1px rule | blob | none |

```js
import '@grantcodes/ui/styles/base.css';
import '@grantcodes/ui/components/blob/blob.js';
import '@grantcodes/ui/components/shape/shape.js';
```
```html
<grantcodes-hero variant="plain">
  <h1>Hi! I'm Grant</h1>
  <p>Frontend engineer in Barcelona.</p>
  <grantcodes-shape slot="background"></grantcodes-shape>
  <grantcodes-blob slot="media"><img src="/me.jpg" alt="Portrait of Grant" width="640" height="640" /></grantcodes-blob>
</grantcodes-hero>
<hr />
```

- **`<hr>`** is styled by base.css as the theme's divider (centred, `--g-spacing-xl` above and below). It keeps its native separator semantics, so use it for real section breaks; every `hr` in Markdown content gets the same look.
- **Blob** crops one slotted image, picture or video (filled with `object-fit: cover`) to an organic blob, square by default. Each blob is generated in the browser, so blobs on a page differ and change on every load; `seed` (number) fixes the shape. `animated` slowly turns the outline (40 s swing) while the media stays upright. Before the script runs it shows one fixed blob. Light DOM; size it from outside, for example `max-inline-size: 22rem`. No parts or events. In React write the tag directly.
- **Shape** draws nested topography rings from a corner, generated in the browser so they differ on every load. `corner` = `top-right` (default) / `top-left` / `bottom-right` / `bottom-left`; `seed` (number; -1, the default, means random) fixes the rings, for screenshots or server-rendered pages. Without a seed the server renders nothing and the rings appear after hydration, settling in once unless reduced motion is set. `animated` slowly stretches each ring out of step with its neighbours (19–41 s loops). A light-DOM primitive. It fills its nearest positioned ancestor behind the content (`position: absolute; inset: 0; z-index: -1`): put it in Hero's `background` slot, or in your own element with `position: relative; isolation: isolate`. Renders nothing in wireframe. Both animations use only compositor-friendly properties and stop under reduced motion.
- Tokens: `--g-divider-mask`, `-mask-size`, `-mask-repeat`, `-width`, `-height`, `-color`; `--g-shape-display`, `--g-shape-color`, `--g-shape-fill-opacity` (per ring; fills stack so inner rings read stronger), `--g-shape-stroke-width`. Override them on an ancestor to tune one page. Shape has no parts or events. In React write the tag directly.
