# Signatures

Signatures are the small, recognisable shapes that make a page feel like it was made by a person. They come from grant.codes: a wavy squiggle, a blob crop and the topography background. Every theme uses the same shapes in its own colours; the rules for using them are shared.

| Slot | grantcodes | grantina | todomap | wireframe |
| --- | --- | --- | --- | --- |
| Divider | wavy squiggle | hairline with a small centred diamond | wavy squiggle | plain 1px rule |
| Background shape | topography, filled teal tints | topography, filled blue tints | topography as outlined contours | none |
| Photo crop | blob | blob | blob | blob |

## Usage rules

- **Where:** Persuade and Experience pages, in the hero and at one or two section breaks. A Read page may use one divider under its header. Operate screens (apps, settings, forms, chat) get none.
- **How many:** one background shape area per page (the hero), at most two dividers per page, the photo crop only on photos of people or a personal portrait, never on screenshots, logos, or product shots.
- **Decoration only:** Divider and Shape have no content, so assistive technology skips them; signatures never carry information, and never sit behind text in a way that drops its contrast below 4.5:1.
- **Colour:** the components take their colours from `--g-divider-color` and `--g-shape-color`, set per theme and for both colour schemes.
- **Motion:** static by default. One hero signature may draw or settle in once on load, gated by `prefers-reduced-motion: no-preference` and using `--g-animation-*` tokens.
- **Weight:** CSS and inline SVG only, no image files, no canvas or WebGL.
- **Social images:** generated OG images do not resolve CSS custom properties or `currentColor`, so give signatures there explicit colours.

## Using them

The library ships one component per slot; the theme decides the shape, so page markup is the same everywhere. API details are in the `grantcodes-design-system` skill (`ui-signatures.md`).

```html
<grantcodes-hero tone="plain" title="Hi! I'm Grant" subtitle="I'm a frontend engineer from Scotland, living in Barcelona.">
  <grantcodes-shape slot="background"></grantcodes-shape>
  <grantcodes-crop slot="media"><img src="/me.jpg" alt="Portrait of Grant" /></grantcodes-crop>
</grantcodes-hero>
<grantcodes-divider></grantcodes-divider>
```

- `grantcodes-divider` for section breaks, `grantcodes-crop` around a portrait or photo of a person, `grantcodes-shape` in a plain Hero's `background` slot.
- Do not redraw a signature in page CSS. To tune one page, override the `--g-divider-*`, `--g-crop-*` or `--g-shape-*` tokens on an ancestor.
- In themes without a shape (grantina, wireframe) `grantcodes-shape` renders nothing, so the same markup is safe everywhere.
