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
- **Decoration only:** Shape has no content, so assistive technology skips it, and the `<hr>` divider is only a section break; signatures never carry information, and never sit behind text in a way that drops its contrast below 4.5:1.
- **Colour:** they take their colours from `--g-divider-color` and `--g-shape-color`, set per theme and for both colour schemes.
- **Motion:** static by default. One hero signature may draw or settle in once on load, gated by `prefers-reduced-motion: no-preference` and using `--g-animation-*` tokens.
- **Weight:** CSS and inline SVG only, no image files, no canvas or WebGL.
- **Social images:** generated OG images do not resolve CSS custom properties or `currentColor`, so give signatures there explicit colours.

## Using them

The divider is a plain `<hr>`, the crop is `grantcodes-blob` and the background is `grantcodes-shape`, so page markup is the same in every theme. API details are in the `grantcodes-design-system` skill (`ui-signatures.md`).

```html
<grantcodes-hero variant="plain">
  <h1>Hi! I'm Grant</h1>
  <p>I'm a frontend engineer from Scotland, living in Barcelona.</p>
  <grantcodes-shape slot="background"></grantcodes-shape>
  <grantcodes-blob slot="media"><img src="/me.jpg" alt="Portrait of Grant" width="640" height="640" /></grantcodes-blob>
</grantcodes-hero>
<hr />
```

- `<hr>` for section breaks, `grantcodes-blob` around a portrait or photo of a person, `grantcodes-shape` in a plain Hero's `background` slot.
- The blob and the topography are generated fresh on every load, so no two pages match; set `seed` when a page needs the same shape each time, and Shape's `corner` to move the rings.
- `animated` on Shape and Blob adds slow ambient motion. Use it on one hero per page at most, never on Blobs in a list or grid, where many moving crops turn into noise.
- Do not redraw a signature in page CSS. To tune one page, override the `--g-divider-*` or `--g-shape-*` tokens on an ancestor.
- In wireframe `grantcodes-shape` renders nothing, so the same markup is safe everywhere.
