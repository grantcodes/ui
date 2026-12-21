# Sheet

Use for a non-modal bottom sheet over a full-screen map or canvas on phones: it rests at `peek`, `half` or `full` and the page stays usable around it. Use Dialog for a modal task and Sidebar for a side panel.

```js
import '@grantcodes/ui/components/sheet/sheet.js';
```
```html
<div class="map-area" style="position: relative; block-size: 100dvh">
  <grantcodes-map …></grantcodes-map>
  <grantcodes-sheet aria-label="Places" snap="half">
    <button slot="handle" type="button"></button>
    <header slot="header"><h2>Places</h2><grantcodes-button><button type="button">Filter</button></grantcodes-button></header>
    <grantcodes-scroll-fade>…list…</grantcodes-scroll-fade>
    <footer slot="footer">…actions…</footer>
  </grantcodes-sheet>
</div>
```

Light DOM; you write every region, in that order. The sheet sits along the bottom of its parent, so give the parent `position: relative` (or any positioned box). The handle is your empty `<button>`: the component names it ("Sheet size: half. Change size") and draws a bar with 3:1 contrast; a tap, Enter or Space cycles peek → half → full → peek, ArrowUp/ArrowDown step. `slot="header"` always shows; `slot="footer"` and the content (the one unmarked child, which is the only part that scrolls, with `overscroll-behavior: contain`) are hidden at `peek`. The host gets role `region`, so give it an `aria-label`.

Dragging starts from the handle, empty header space, or any element you mark `data-sheet-drag`; buttons, links and inputs in the header keep working and never drag. The sheet follows the pointer 1:1, then snaps to the stop nearest where the release speed would carry it (a held finger does not flick). A drag never also clicks the handle.

`snap` (`peek|half|full`, default `half`) reflects as an attribute; setting it moves the sheet silently, while a user move fires bubbling `snap-change` with `{ snap }`. Once the sheet settles (after a drag, a transition, a resize or a `static` change; never per frame) it fires `inset-change` with `{ top, right, bottom, left }` in px of its parent that it covers, sets `--g-sheet-inset-block-end` on the parent, and keeps the last value in `insets`. Pass the detail to a map's padding (MapLibre `map.easeTo({ padding })`) so markers stay out from under it, or position a floating button with `bottom: calc(var(--g-sheet-inset-block-end) + 1rem)`.

`static` turns off the stops, handle and drag and leaves an in-flow panel with all corners rounded; toggle it from a media query (`matchMedia('(width >= 40em)')`) and position it yourself as a floating card. A static card narrower than its parent reports `left` (or `right`) instead of `bottom`.

Size the stops with `--g-sheet-peek-size` (default `auto`: handle plus header), `--g-sheet-half-size` (`50%`) and `--g-sheet-full-size` (`calc(100% - var(--g-spacing-lg))`), all relative to the parent. `--g-sheet-radius` and `--g-sheet-padding` set the corners and region padding; the handle's inset focus ring uses radius minus padding. It lifts above an on-screen keyboard (visualViewport, or `env(keyboard-inset-height)` when the page opts in to `navigator.virtualKeyboard.overlaysContent`), skips transitions while dragging, honours `prefers-reduced-motion`, and follows the colour scheme. Unless `static`, it pads its regions clear of the bottom and side safe-area insets on a `viewport-fit=cover` page (a keyboard lift counts towards the bottom one) while its background reaches the edges; `--g-safe-area-inset-bottom/left/right` (default `env(safe-area-inset-*)`) override them, so set `--g-safe-area-inset-bottom: 0px` when the parent does not reach the bottom of the screen. Content scrolling does not hand off to the sheet: drag the handle or header to resize.

In React 19 write the tag directly; `onsnap-change` and `oninset-change` are typed via `@grantcodes/ui/custom-elements`.
