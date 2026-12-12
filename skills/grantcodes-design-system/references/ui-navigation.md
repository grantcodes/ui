# AppBar, MenuToggle, NavLink, Breadcrumb, Pagination, Footer

Use AppBar for primary navigation, Breadcrumb for hierarchy, Pagination for previous/next URLs, Footer for grouped page-end links. Use native nav/anchors for custom routing; none of these supplies a router.

```js
import '@grantcodes/ui/components/app-bar/app-bar.js';
import '@grantcodes/ui/components/app-bar/nav-link.js';
import '@grantcodes/ui/components/breadcrumb/breadcrumb.js';
import '@grantcodes/ui/components/pagination/pagination.js';
import '@grantcodes/ui/components/footer/footer.js';
```
```html
<grantcodes-app-bar sticky>
  <a slot="logo" href="/">Example</a>
  <grantcodes-nav-link slot="nav"><a href="/docs" aria-current="page">Docs</a></grantcodes-nav-link>
  <button slot="actions" type="button">Sign in</button>
</grantcodes-app-bar>
<grantcodes-breadcrumb>
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/docs" aria-current="page">Docs</a></li>
  </ol>
</grantcodes-breadcrumb>
<grantcodes-pagination previous-href="/page/1" next-href="/page/3"></grantcodes-pagination>
<grantcodes-footer columns="2">
  <grantcodes-footer-column><h2>Resources</h2><a href="/docs">Docs</a></grantcodes-footer-column>
  <grantcodes-footer-column><h2>Company</h2><a href="/about">About</a></grantcodes-footer-column>
  <p slot="bottom">© Example</p>
</grantcodes-footer>
```

- AppBar: sticky/transparent booleans, both false; `color="default|primary"` (reflected, default `default`). `primary` fills the bar and open mobile menu with `--g-color-primary-500` and switches the slotted `a[slot="logo"]`, NavLinks, `color="neutral"` Buttons, the mobile menu toggle and focus rings to `--g-color-content-primary-knockout`; other slotted content inherits it as the text colour (use `color: inherit` on custom links). Dropdown and Popover panels opened from the bar keep the normal surface colours. Slots logo/nav/actions. The mobile menu button and overlay render only when the nav slot has content; the empty nav landmark is hidden. Mobile toggle emits `menu-toggle` with { open }; Escape and desktop breakpoint close it. No public mobile-open property. Part `nav`; native trigger/menu names are built in, but label your actions. Mobile navigation is not a modal focus trap.
- MenuToggle: import `@grantcodes/ui/components/menu-toggle/menu-toggle.js`. The app bar and default SidebarToggle reuse its hamburger-to-X animation. `expanded` defaults false; listen for native `click` and update it yourself. `controlsElement` accepts the target Element and uses feature-detected ARIA element references across shadow roots (no invalid cross-root ID fallback). Labels are Open menu / Close menu. `focus()` forwards to the native button; parts `button`/`icon`; reduced motion disables transitions. No independent toggle event or panel behaviour.
- NavLink: a light-DOM wrapper that styles its anchor child like a ghost button; no href property or routing API. Set `aria-current="page"` on that anchor.
- Breadcrumb: a light-DOM navigation landmark named "Breadcrumb" (from ElementInternals; your own `aria-label` wins) around an `<ol>` of `<li>` items you write. Put `aria-current="page"` on the current link or item. The separator is the CSS string `--g-breadcrumb-separator` (default `"/"`). Narrow screens show the last two items. There is no BreadcrumbItem.
- Pagination: previousHref/nextHref properties map to previous-href/next-href. Empty URLs omit buttons. page/pages exist but do not generate numbered links or compute URLs. No change event.
- Footer: light DOM, a `contentinfo` landmark (from ElementInternals). `columns` (default 3) is the most columns side by side; narrower footers wrap to fewer. Children are FooterColumns (a heading and a `<ul>` of links) plus an optional `slot="bottom"` row. footer.js registers both.

In React write `grantcodes-nav-link` and `grantcodes-breadcrumb` tags directly. In React write `grantcodes-footer` too. React exports MenuToggle (use expanded/onClick), AppBar, Pagination; AppBar maps onMenuToggle (Event-typed).

AppBar and MenuToggle declare parts here. Tokens: AppBar uses background-default, border-subtle, content-default and spacing (primary: primary-500 and content-primary-knockout); NavLink uses content-default and focus-ring tokens; Breadcrumb uses content-subtle/default and primary-700; Footer uses background-subtle, border-subtle/default, content-subtle; Pagination has no direct token hook (its Button descendants do). Maintain heading order and distinguish multiple navigation landmarks.
