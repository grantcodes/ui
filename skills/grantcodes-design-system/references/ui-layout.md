# Card and Container

Use Card for a content surface and Container for width/padding, not interactive behaviour. Native sections/articles are better when their semantics or fully custom layout are the only requirement.

```js
import '@grantcodes/ui/components/card/card.js';
import '@grantcodes/ui/components/container/container.js';
```
```html
<grantcodes-container width="prose">
  <grantcodes-card>
    <h2 slot="header">Account</h2>
    <p>Your account details.</p>
    <a slot="footer" href="/account">Manage account</a>
  </grantcodes-card>
</grantcodes-container>
```

Card is a light-DOM component and needs no JS. Region markers: `slot="header"` (always drawn on top, edge to edge; header media bleeds to the edges) and `slot="footer"` (always at the bottom; a button group can be the footer itself); everything else is padded content, except direct `img`, `picture` and `video` children, which run edge to edge (and meet the card's edge when first or last), as a gallery or map does. `flat` drops the frame. A card inside a link (`<a href><grantcodes-card>`) lifts on hover; give navigation that real anchor and avoid nested interactive surfaces. No custom events.

Container: light DOM, no JS needed. `width` wide/full/prose/viewport (page width when unset; `align` was renamed); nopad boolean false. Not a landmark. No custom methods/events.

Page CSS reaches the regions: keep element resets off them (`h2:not([slot])`, `main > header`, not `h2 { margin: 0 }` or `header { display: grid }`, which undo the header's negative margins and flex), and don't override the card's `display` or `gap`, which give it its spacing.

In React write both tags directly. Neither declares parts. `--g-card-padding` (default `--g-spacing-md`) sets the card's padding. Card consumes `--g-color-background-default`, `--g-color-border-default`, `--g-border-radius-md`, `--g-box-shadow-md`, `--g-spacing-md`. Container uses `--g-spacing-md`; do not invent max-width tokens.
