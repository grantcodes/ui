# Signatures

Signatures are the small, recognisable shapes that make a page feel like it was made by a person and belongs to its theme. Every theme fills the same three slots with its own shape; the rules for using them are shared.

| Slot | grantcodes | grantina | todomap | wireframe |
| --- | --- | --- | --- | --- |
| Divider | wavy squiggle | hairline with a small centred diamond | dotted route ending in a pin dot | plain 1px rule |
| Background shape | soft blobs behind the hero | none: space is the luxury | faint map contour lines | none |
| Photo crop | blob | arch (rounded top) | pin (teardrop) | none: `--g-border-radius-md` |

## Usage rules

- **Where:** Persuade and Experience pages, in the hero and at one or two section breaks. A Read page may use one divider under its header. Operate screens (apps, settings, forms, chat) get none.
- **How many:** one background shape area per page (the hero), at most two dividers per page, the photo crop only on photos of people or a personal portrait, never on screenshots, logos, or product shots.
- **Decoration only:** signatures are `aria-hidden` or CSS-only, never carry information, and never sit behind text in a way that drops its contrast below 4.5:1.
- **Colour:** draw with semantic tokens. Background shapes use the lightest steps of the theme's secondary ramp (`--g-color-secondary-100`/`200`); dividers use the primary content colour or the secondary mid steps. Check both colour schemes; pick steps with `light-dark()` when the ramp does not flip.
- **Motion:** static by default. One hero signature may draw or settle in once on load, gated by `prefers-reduced-motion: no-preference` and using `--g-animation-*` tokens.
- **Weight:** CSS and inline SVG only, no image files, no canvas or WebGL.
- **Social images:** generated OG images do not resolve CSS custom properties or `currentColor`, so give signatures there explicit colours.

## Drawing them today

The library does not ship signature components yet. Until it does, draw them in page CSS with tokens. When a component or token ships, use it instead.

**Wavy squiggle (grantcodes divider).** A repeating wave used as a mask, so its colour comes from a token:

```css
.squiggle {
  display: block;
  inline-size: 8rem;
  block-size: 0.5rem;
  margin-inline: auto;
  background-color: var(--g-color-content-primary);
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='8' viewBox='0 0 16 8'%3E%3Cpath d='M0 4 Q4 0 8 4 T16 4' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E") repeat-x left center / 16px 8px;
}
```

```html
<span class="squiggle" aria-hidden="true"></span>
```

**Blob crop (grantcodes photo).** Uneven radii, no image editing:

```css
.blob-photo {
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 63% 37% 54% 46% / 55% 48% 52% 45%;
}
```

**Background blobs (grantcodes hero).** Large blob-radius shapes behind the hero content: an `aria-hidden` element positioned inside a hero that sets `isolation: isolate`, `z-index: -1`, `pointer-events: none`, filled with `--g-color-secondary-100`. Keep them off the text column or confirm contrast.

**Arch crop (grantina photo).**

```css
.arch-photo {
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-start-start-radius: 50% 30%;
  border-start-end-radius: 50% 30%;
}
```

**Pin crop (todomap photo).** A teardrop pointing down and left, like a map pin:

```css
.pin-photo {
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 50% 50% 50% 0;
}
```

**Dotted route (todomap divider).** A dotted line in the primary colour ending in a filled dot:

```css
.route {
  display: flex;
  align-items: center;
  border-block-start: 3px dotted var(--g-color-content-primary);
  inline-size: 8rem;
  margin-inline: auto;
}
.route::after {
  content: '';
  margin-inline-start: auto;
  inline-size: 0.75rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--g-color-content-primary);
  translate: 0 -50%;
}
```

**Hairline with diamond (grantina divider).** A 1px `--g-color-border-default` rule with a small rotated square centred on it, in the primary colour.
