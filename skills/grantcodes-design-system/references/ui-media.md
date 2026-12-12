# Avatar, Person, Gallery, Icon, CodePreview

Use these for media/identity composition; prefer native img/figure/pre when their extra presentation isn't needed.

## Avatar and Person

```js
import '@grantcodes/ui/components/avatar/avatar.js';
import '@grantcodes/ui/components/person/person.js';
```
```html
<grantcodes-avatar name="Ada Lovelace" src="/ada.jpg" alt="Ada Lovelace" size="small"></grantcodes-avatar>
<grantcodes-person name="Ada Lovelace" job="Analyst" company="Analytical Engine" avatar="/ada.jpg" description="Computing pioneer"></grantcodes-person>
```

Avatar: src/name/alt/initials, size small/medium/large (medium default). No slots. Initials (from `initials` or name) scale with the avatar size (h6 family and weight, about 40% of its width), stay on one line, and sit under the image as a CSS background, so a missing, loading or failed src shows them without JS; the image loads eagerly, and its inline `style` needs `style-src 'unsafe-inline'` under a strict CSP. The host is the circle, so it keeps its size before JS runs. The accessible name (alt, then name, then initials) is set on the host with `role="img"` once JS runs. Person: name, job, company, description, avatar, alt, size, all string props rendering an Avatar and the text beside it; `role` and the description slot are gone (use `job` and `description`). Both are primitives: set props, not children.

No declared parts. Avatar uses primary-200/900, spacing and typography tokens; Person uses `--g-color-content-subtle`, body typography and spacing.

## Gallery

```js
import '@grantcodes/ui/components/gallery/gallery.js';
```
```html
<grantcodes-gallery>
  <figure>
    <a href="/garden.jpg"><img src="/garden-thumb.jpg" alt="Community garden in spring" width="400" height="400" /></a>
    <figcaption>Spring planting</figcaption>
  </figure>
  <dialog slot="lightbox" closedby="any" aria-label="Full-size photo"><img alt="" /><figcaption></figcaption></dialog>
</grantcodes-gallery>
```

Gallery is light DOM: its children are `<figure>`s (an `<img>`, optionally wrapped in a link to the full size, and a `<figcaption>` shown over the image) or plain `<img>`/`<video>`/`<audio>` (keep media this way when it carries microformats). `variant` is `default` (grid) or `filmstrip` (one scrolling row; the component makes it a focusable region named Gallery). Without JS a linked image opens via its link. With a `<dialog slot="lightbox">` holding an `<img>` (and optionally a `<figcaption>`), a click on a linked image shows it there: the dialog image gets the link's `href` and the thumbnail's `alt`. Close it with `closedby="any"` or your own `command="close"` button. Supply intrinsic `width`/`height` so the layout holds before images load. `grantcodes-gallery-image` is gone.

`--g-gallery-columns` (3), `--g-gallery-gap` (0; 4px in the filmstrip) and `--g-gallery-height` (240px filmstrip row) size it. Grid images sharing a row crop square; a lone image keeps its ratio. Inside a `grantcodes-card` the gallery runs edge to edge. No parts.

## Icon

```js
import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { Reply } from '@grantcodes/ui/icons';
import '@grantcodes/ui/components/icon/icon.js';

const icon = html`<grantcodes-icon aria-hidden="true">${unsafeHTML(Reply)}</grantcodes-icon>`;
```

Icon is light DOM and needs no JS: its child is an SVG, not an icon name. Use unsafeHTML only with trusted bundled SVG strings; never user SVG without sanitization. Icons inherit currentColor and size slotted SVG to 1em; no declared parts/tokens. Give meaningful SVGs role=img and a name; hide decorative ones. React SVG exports are separate at `@grantcodes/ui/icons/react`.

## CodePreview

```js
import '@grantcodes/ui/components/code-preview/code-preview.js';
```
```html
<grantcodes-code-preview language="html" theme="aurora-x">&lt;p&gt;Hello&lt;/p&gt;</grantcodes-code-preview>
```

A primitive: the code is its `text` (the escaped text child, read once, or the `text` property from script), never live HTML. It shows as plain preformatted text until Shiki loads in the browser, then highlights; changing `text`, `language` or `theme` highlights again. language defaults html; theme is a Shiki theme (aurora-x default), not a design-system theme. `doHighlight()` is gone. No editing/copy event API. Tokens include code font family, border-radius-md, box-shadow-sm and spacing-md; no parts.

React exports Avatar, Person, Icon, CodePreview; write `grantcodes-gallery` directly. None maps custom events.
