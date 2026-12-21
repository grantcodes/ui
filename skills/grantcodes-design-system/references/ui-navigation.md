# AppBar, MenuToggle, NavLink, Breadcrumb, Pagination, Footer

Use AppBar for primary navigation, Breadcrumb for hierarchy, Pagination for previous/next links, Footer for grouped page-end links. Use native nav/anchors for custom routing; none of these supplies a router. For tab-styled section links (each tab its own URL), use [Tabs](ui-disclosure.md) with a `<nav>` of links.

```js
import '@grantcodes/ui/components/app-bar/app-bar.js';
import '@grantcodes/ui/components/app-bar/nav-link.js';
import '@grantcodes/ui/components/menu-toggle/menu-toggle.js';
import '@grantcodes/ui/components/breadcrumb/breadcrumb.js';
import '@grantcodes/ui/components/pagination/pagination.js';
import '@grantcodes/ui/components/footer/footer.js';
```
```html
<grantcodes-app-bar sticky>
  <a slot="logo" href="/">Example</a>
  <grantcodes-menu-toggle slot="toggle"></grantcodes-menu-toggle>
  <nav slot="nav" aria-label="Main">
    <ul><li><grantcodes-nav-link><a href="/docs" aria-current="page">Docs</a></grantcodes-nav-link></li></ul>
  </nav>
  <div slot="actions"><grantcodes-button><a href="/sign-in">Sign in</a></grantcodes-button></div>
</grantcodes-app-bar>
<grantcodes-breadcrumb>
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/docs" aria-current="page">Docs</a></li>
  </ol>
</grantcodes-breadcrumb>
<grantcodes-pagination>
  <grantcodes-button slot="previous"><a href="/page/1" rel="prev">Previous</a></grantcodes-button>
  <grantcodes-button slot="next"><a href="/page/3" rel="next">Next</a></grantcodes-button>
</grantcodes-pagination>
<grantcodes-footer columns="2">
  <grantcodes-footer-column><h2>Resources</h2><a href="/docs">Docs</a></grantcodes-footer-column>
  <grantcodes-footer-column><h2>Company</h2><a href="/about">About</a></grantcodes-footer-column>
  <p slot="bottom">© Example</p>
</grantcodes-footer>
```

- AppBar: a light-DOM `banner` landmark (from ElementInternals). sticky/transparent booleans, both false; `color="default|primary"` (default `default`). `primary` fills the bar and open menu with `--g-color-primary-500` and switches `a[slot="logo"]`, NavLinks, `color="neutral"` Buttons, the toggle and focus rings to `--g-color-content-primary-knockout`; dropdown and popover panels opened from the bar keep the surface colours. Regions you write: `slot="logo"`, `slot="nav"` (a `<ul>` or a `<nav>` holding one; give a `<nav>` its own label), `slot="actions"` and `slot="toggle"` (a grantcodes-menu-toggle or button; write it before the nav so Tab goes from it into the open menu, the bar still shows it at the end). Below 768px the toggle opens the nav as a panel under the bar (under 480px the actions also move into the menu, which opens inside the bar, so the closed bar is just the logo and toggle) (the component wires the toggle's `aria-controls`/`aria-expanded`); Escape (which returns focus to the toggle if it was in the menu), a click on the backdrop and widening past 768px close it, and `menu-toggle` fires with { open }. The bar stays on one row: the logo region keeps its size while there is room and shrinks first (a truncating title inside it needs `min-inline-size: 0` plus `overflow: hidden` or `clip`, `text-overflow: ellipsis` and `white-space: nowrap`), the actions keep theirs at the end, and a nav in the row scrolls sideways with a fade. Without JS, or without a toggle, the nav stays visible in the row; without JS under 480px the nav and actions take rows of their own. `setMenuOpen(open)` and `menuOpen` control it from script. Not a modal focus trap. On a `viewport-fit=cover` page the bar adds the top safe-area inset to its top padding and keeps its content clear of the side insets, while its background fills the area behind the notch; `--g-safe-area-inset-top/left/right` (default `env(safe-area-inset-*)`) override them, so set `--g-safe-area-inset-top: 0px` on a bar that is not at the top edge. To slim or widen the bar, set `--g-app-bar-padding-block` and `--g-app-bar-padding-inline` (both `--g-spacing-md`) and `--g-app-bar-max-inline-size` (`1200px`; `100%` for a full-width bar) instead of `padding`, which would drop the insets.
- MenuToggle: an Elena primitive rendering one button with the hamburger-to-X animation. `expanded` (false), `controls` (the id it opens, as `aria-controls`) and `flush="start|end|both"`, which pulls that end out to the icon so a toggle starting or ending a row lines up with the content beside it (as on Button). In an app bar, a ghost action that ends the bar takes `flush="end"` the same way. Listen for native `click` and update `expanded` yourself (AppBar and SidebarToggle do it for theirs). Labels are Open menu / Close menu. `focus()` forwards to the button; reduced motion disables transitions. No parts.
- NavLink: a light-DOM wrapper that styles its anchor child like a ghost button; no href property or routing API. Set `aria-current="page"` on that anchor.
- Breadcrumb: a light-DOM navigation landmark named "Breadcrumb" (from ElementInternals; your own `aria-label` wins) around an `<ol>` of `<li>` items you write. Put `aria-current="page"` on the current link or item. The separator is the CSS string `--g-breadcrumb-separator` (default `"/"`). The trail stays on one line: when it is too long the list scrolls sideways, starting with the current item (or the last one) in view, and every item stays reachable. There is no BreadcrumbItem.
- Pagination: a light-DOM `navigation` landmark (named Pagination, from ElementInternals) around the links you write: `slot="previous"` and `slot="next"` children, usually grantcodes-buttons around `<a rel="prev">`/`<a rel="next">`. Leave out the link a page does not have; next stays at the end. Renders on the server as written. The `previous`/`next` attributes are gone (6.0). No numbered links and no change event.
- Footer: light DOM, a `contentinfo` landmark (from ElementInternals). `columns` (default 3) is the most columns side by side; narrower footers wrap to fewer. Children are FooterColumns (a heading and a `<ul>` of links) plus an optional `slot="bottom"` row. footer.js registers both. On a `viewport-fit=cover` page it adds the bottom safe-area inset to its bottom padding and keeps its content clear of the side insets, while its background fills the edges; `--g-safe-area-inset-bottom/left/right` (default `env(safe-area-inset-*)`) override them, so set `--g-safe-area-inset-bottom: 0px` on a footer that is not at the bottom edge.

In React write `grantcodes-nav-link` and `grantcodes-breadcrumb` tags directly. In React write these tags directly. React exports Pagination; 

No declared parts. Tokens: AppBar uses background-default, border-subtle, content-default and spacing (primary: primary-500 and content-primary-knockout); NavLink uses content-default and focus-ring tokens; Breadcrumb uses content-subtle/default and link-color-content-default/hover; Footer uses background-subtle, border-subtle/default, content-subtle; Pagination has no direct token hook (its Button descendants do). Maintain heading order and distinguish multiple navigation landmarks.
