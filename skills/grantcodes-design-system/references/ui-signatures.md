# Signatures: Divider, Crop and Shape

Three signature components share their shapes across themes; the theme sets their colours and a few details. The markup is the same in every theme.

| Theme | Divider | Crop | Shape |
| --- | --- | --- | --- |
| grantcodes | wavy squiggle | blob | topography, filled teal tints |
| grantina | hairline with a diamond | blob | topography, filled blue tints |
| todomap | wavy squiggle | blob | topography as outlined contours |
| wireframe | plain 1px rule | blob | none |

```js
import '@grantcodes/ui/components/divider/divider.js';
import '@grantcodes/ui/components/crop/crop.js';
import '@grantcodes/ui/components/shape/shape.js';
```
```html
<grantcodes-hero tone="plain" title="Hi! I'm Grant" subtitle="Frontend engineer in Barcelona.">
  <grantcodes-shape slot="background"></grantcodes-shape>
  <grantcodes-crop slot="media"><img src="/me.jpg" alt="Portrait of Grant" /></grantcodes-crop>
</grantcodes-hero>
<grantcodes-divider></grantcodes-divider>
```

- **Divider** has no properties or slots. It is a decorative block with no content, so screen readers skip it; use a native `<hr>` when the break carries meaning. Centred, width and height from the theme.
- **Crop** has a default slot for one image, picture or video, which fills it with `object-fit: cover`. Size it from outside (inline-size); the theme sets aspect ratio and radius. Give the image alt text when it carries meaning.
- **Shape** has no properties or slots. It fills its nearest positioned ancestor behind the content (`position: absolute; inset: 0; z-index: -1`): put it in Hero's `background` slot, or inside your own element with `position: relative; isolation: isolate`. It draws six nested topography rings anchored to the top-right corner (the grant.codes background); the rings settle in once on load unless reduced motion is set. It renders nothing in wireframe.
- Tokens: `--g-divider-mask`, `-mask-size`, `-mask-repeat`, `-width`, `-height`, `-color`; `--g-crop-radius`, `--g-crop-aspect-ratio`; `--g-shape-display`, `--g-shape-color`, `--g-shape-fill-opacity` (per ring; fills stack so inner rings read stronger), `--g-shape-stroke-width`. Override them on an ancestor to tune one page. No declared parts or events. React: Divider, Crop, Shape.
