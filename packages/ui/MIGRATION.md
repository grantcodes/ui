# Migrating

## 6.x to 7.0

`grantcodes-list` wraps a native `<ol>` or `<ul>`, and each `grantcodes-list-item` goes in an `<li>`. The list semantics now come from those elements, so they work without JavaScript and a list can be ordered; List and ListItem no longer set `list`/`listitem` roles. The dividers moved from the rows to the `<li>`s. A list-item directly inside the list is no longer styled or announced as a list.

```html
<!-- 6.x -->
<grantcodes-list>
  <grantcodes-list-item><a href="/inbox">Inbox</a></grantcodes-list-item>
</grantcodes-list>

<!-- 7.0 -->
<grantcodes-list>
  <ul>
    <li><grantcodes-list-item><a href="/inbox">Inbox</a></grantcodes-list-item></li>
  </ul>
</grantcodes-list>
```

## 5.x to 6.0

`grantcodes-pagination` no longer draws its links from `previous` and `next`, so it renders on the server and without JavaScript. Write the links yourself, leaving out the one a page does not have:

```html
<!-- 5.x -->
<grantcodes-pagination previous="/page/1" next="/page/3"></grantcodes-pagination>

<!-- 6.0 -->
<grantcodes-pagination>
  <grantcodes-button slot="previous"><a href="/page/1" rel="prev">Previous</a></grantcodes-button>
  <grantcodes-button slot="next"><a href="/page/3" rel="next">Next</a></grantcodes-button>
</grantcodes-pagination>
```

## 4.x to 5.0

5.0 rebuilds every component as an [Elena](https://elenajs.com) light-DOM custom element. There is no shadow DOM: you write native HTML inside the tags, and they style it and add behaviour. Most components now work before or without JavaScript, and your own CSS reaches everything inside them.

### Setup

| 4.x | 5.0 |
| --- | --- |
| `@grantcodes/ui/react` wrappers (`Button`, `Dialog`, `Post`, …) | Removed. React 19 renders the tags directly; type them with `@grantcodes/ui/custom-elements` (below). |
| `@grantcodes/ui/vite-plugin`, `@grantcodes/ui/css-import-attributes` | Removed. JS no longer imports CSS. |
| Component JS loaded its own CSS | Load `@grantcodes/ui/styles/all.css` (or `base.css` plus `components.css`) and one theme. |
| `lit`, `@lit/react` dependencies | Gone. `@elenajs/core` is the only runtime dependency for components. |

```js
import '@grantcodes/ui'; // registers every tag; or import '@grantcodes/ui/components/<name>/<name>.js'
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/styles/themes/grantcodes.css';
```

```ts
// React 19: type the tags once, e.g. in a global .d.ts
import type { CustomElements } from '@grantcodes/ui/custom-elements';
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
}
```

In React, pass arrays and objects (`markers`, `segments`, `entry`, `labels`) as properties; a JSON string set as a property stays a string.

### Patterns that changed everywhere

- **Slots are attributes on your elements.** `slot="header"` and the rest still mark regions, but there are no `<slot>`s, so content without a `slot` goes where you write it. Styling hooks are the tags' attributes and `--g-*` tokens; `::part()` is gone.
- **You write the controls.** Buttons, close buttons, links, form controls and labels are your own native elements. Props that generated them (`title`, `href`, `dismissible`, `label`, …) are removed.
- **Props are one lowercase word.** Multi-word attributes were renamed (`next-href` → `next`); `title` is never a prop (it became `heading` or markup).
- **Colours:** `error` variants are `danger` (badge, notice, toast).
- **Arrays and objects** take JSON in attributes (`markers='[…]'`) or real values as properties.

### Removed tags

| Tag | Use instead |
| --- | --- |
| `grantcodes-accordion-item` | `<details name="…"><summary>…</summary>…</details>` inside `grantcodes-accordion` |
| `grantcodes-breadcrumb-item` | An `<ol>` of `<li><a>` inside `grantcodes-breadcrumb`; `aria-current="page"` on the last |
| `grantcodes-dropdown-item` | `<button>`s (or `<a>`s) in the dropdown's `slot="menu"` element |
| `grantcodes-gallery-image` | `<figure><img>…</figure>` (optionally wrapped in a link to the full image) inside `grantcodes-gallery` |
| `grantcodes-tab`, `grantcodes-tabs-button` | A `slot="tabs"` element of `<button>`s, then one panel element per button, inside `grantcodes-tabs` |
| `grantcodes-map-marker` | The map's `markers` prop (`[{ lat, lng, label }]`). Since restored, holding your own markup: see `map` below. |
| `grantcodes-post-header`, `-content`, `-context`, `-footer`, `-responses`, `-title` | One `grantcodes-post` with an `entry` (or `@grantcodes/astro`'s `Post`) |

### Component changes

| Tag | 4.x | 5.0 |
| --- | --- | --- |
| `button` | `<grantcodes-button href type disabled …>Label</grantcodes-button>`; `start`/`end` slots; `aria-*` props | Wraps your own element: `<grantcodes-button><button type="submit">Label</button></grantcodes-button>` or `<grantcodes-button><a href="/x">Label</a></grantcodes-button>`. Keeps `variant`, `color`, `size`, `block`, `round`. Every native attribute goes on the inner element; icons are inline `<svg>`; a disabled link is `<a aria-disabled="true">`. |
| `button-group` | `::part(base)` for layout | No part; style the tag. `variant="joined\|spaced"` and `orientation` unchanged. |
| `badge` | `variant="error"` | `variant="danger"` |
| `breadcrumb` | `separator` prop, `breadcrumb-item` children | `--g-breadcrumb-separator`; an `<ol>` of links |
| `card` | `hasHeader`/`hasFooter` | Detected from `slot="header"`/`slot="footer"` children. `flat` unchanged. |
| `container` | `align` | `width="wide\|full\|prose\|viewport"` |
| `dialog` | `dismissible`, generated close button | Wraps your `<dialog>`; `slot="header"`/`"footer"` go inside it. Write the close button (`<button commandfor="id" command="close">`). Open with `command="show-modal"` or the `open` property; `closedby="any"` on the dialog for light dismiss. `fullscreen` and the `toggle` event remain. |
| `dropdown` | `dropdown-item` children | `slot="trigger"` (a button) and `slot="menu"` (your items); fires `select` with `detail.item`. |
| `popover` | Content as children | `slot="trigger"` and `slot="panel"`. |
| `tooltip` | `label`/`description` string props | Your trigger plus a `slot="tooltip"` element holding the text; `kind="label"` names the trigger instead of describing it. |
| `form-field` | `label`, `help`, `error`, `direction` props | Write `<label>` and the control, plus optional `slot="help"` and `slot="error"` elements. The error shows whenever it is present. Checkbox and radio layout is automatic; groups use `<fieldset><legend>`. |
| `hero` | `title`, `subtitle`, `button`, `href`, `center` | Write the heading, text and button. `align="start\|center"`; `size` and `variant` unchanged; `slot="media"` and `slot="background"`. |
| `media-text` | `title`, `text`, `media`, `cta` (JSON) | Write the heading, text and button; `slot="media"` for the image or video. `reverse`, `variant` unchanged. |
| `cta`, `feature-list`, `logo-cloud`, `newsletter`, `pricing`, `stats`, `testimonials` | `title`, `text`, `items`, `tiers`, `logos`, `primary-action` … props | CSS-only: write the section's HTML (a heading, a lead `<p>`, then a list, `<dl>`, form or button group) and the tag styles it. All take `align="start\|center"` and `variant`. Pricing marks tiers with `data-highlighted` and missing features with `data-excluded`. See each component's docs for the markup. |
| `app-bar` | Generated nav and toggle | `slot="logo"`, `slot="toggle"` (a `grantcodes-menu-toggle`, written before the nav), `slot="nav"` (a `<ul>` or `<nav>`), `slot="actions"`. |
| `menu-toggle` | — | New `controls` and `expanded` props (the app bar sets them). |
| `sidebar` | `slot="header"`, `slot="content"`, `slot="footer"` children | Wraps your `<dialog>`; the three regions go inside it (`<grantcodes-sidebar><dialog><nav slot="content">…</nav></dialog></grantcodes-sidebar>`). New `drawer-toggle` event. |
| `sidebar-toggle` | Your own button inside it | Takes no content and renders a menu toggle. For your own trigger, skip the tag and call `sidebar.requestOpen(true, button)` from the button's click. |
| `list-item` | `href`, `target`, `rel`, `current` | Write the `<a>` (with `aria-current`); `slot="start"`, `slot="end"`, `slot="description"`. |
| `footer` | Children only | Default region plus `slot="bottom"`. |
| `gallery` | `gallery-image` children | `<figure>`s; an optional `<dialog slot="lightbox"><img></dialog>` for a lightbox. |
| `tabs` | `tab` children | See removed tags. `selected` (index) and a `change` event are new. |
| `notice` | `title`, `dismissable`, `variant="error"` | Write the heading; a `slot="dismiss"` button hides it and fires `dismiss`; `variant="danger"`. |
| `toast` | `title`, `variant="error"` | `heading`; `variant="danger"`. |
| `loading` | — | Label from its text (default "Loading"). |
| `dropzone` | `fullscreenOnDrag` | `fullscreen`; wraps your file input. |
| `countdown` | `days-label`, `hours-label`, `minutes-label`, `seconds-label`, `past-message`, `show-seconds` | `labels` (`{ days, hours, minutes, seconds }`), `ended`, `seconds`. |
| `map` | `cooperative-gestures`, `directions-url`, `map-marker` children | `cooperative`, `directions`, `markers`. Rich markers are `<grantcodes-map-marker lat lng>` children again, holding your own markup (a button, a popover) rather than generated content. |
| `pagination` | `previous-href`, `next-href`, `page`, `pages` | `previous`, `next` (`page`/`pages` were unused). |
| `person` | `role`, `description` slot | `job`, `description` prop. |
| `chat-message`, `chat-thread` | `assistant-name`; thread `empty` slot | `assistant`; thread `empty` prop. |
| `chat-markdown`, `chat-reasoning` | `text` prop | Elena's built-in `text` (same attribute and property). |
| `post` (new) | `post-*` tags, React `Post` | `grantcodes-post` with `entry` and `options` properties (`sanitize`, `collapsible`, `compact`, `headingLevel`, …); `flat`. |

### CSS

- Styles are in cascade layers `reset, base, utilities, components`; component CSS is `@scope`d to its tag. Unlayered page CSS wins over all of it.
- Tokens keep their `--g-*` names. The focus ring now applies to every focusable element from the reset layer.
- `styles/focus-ring.css` keeps the `.focus-ring` class, to restore the ring where your CSS removes it.

#### Your CSS reaches the component's markup

Unlayered page CSS beats the layered component CSS, and the regions are your elements, so page rules now apply to them:

- **Don't set `display` on a popover's `slot="panel"` or a dropdown's `slot="menu"`.** It overrides the closed popover's `display: none`, leaving the closed panel in the layout (invisible but focusable and announced). Put the layout on an inner wrapper.
- **Keep element resets off region markers.** `h2 { margin: 0 }` or `header { display: grid }` undoes card and dialog regions (`slot="header"` uses negative margins and flex). Scope them: `h2:not([slot])`, `main > header`.
- **Don't override a component's own `display` or `gap`** (`grantcodes-card { display: block }`, `grantcodes-accordion { gap: 0 }`): its spacing comes from them.

#### Custom properties

Component hooks moved to the `--g-` prefix; the rest are private (`--_*`).

| 4.x | 5.0 |
| --- | --- |
| `--sidebar-width`, `--sidebar-breakpoint` | `--g-sidebar-width`, `--g-sidebar-breakpoint` |
| `--popover-inline-size` | `--g-popover-inline-size` (plus `--g-popover-max-inline-size`) |
| `--popover-offset` | Removed; set `margin-block` on the `slot="panel"` element. |
| `--component-breadcrumb-separator` | `--g-breadcrumb-separator` |
| `--gallery-columns`, `--gallery-gap`, `--filmstrip-height` | `--g-gallery-columns`, `--g-gallery-gap`, `--g-gallery-height` |
| `--map-height` | `--g-map-height` |
| `--columns` (feature-list, stats), `--footer-columns` | The tag's `columns` attribute. |
| `--height`, `--inner-width` (loading), `--border-width` (tabs), `--toast-offset` | Private; style the element itself (`grantcodes-loading { block-size: 1rem }`). |

### Server rendering

Components need a DOM shim on the server (`@elenajs/ssr/shim`) before their modules load. With Astro, use `@grantcodes/astro` 2.0, which handles it; see its MIGRATION.md.
