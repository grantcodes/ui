# Accordion and Tabs

Accordion permits independent expanded sections; Tabs switches one selected panel, or styles a `<nav>` of links for routed views. Prefer native details for a lone disclosure or when React needs a simple accordion without custom JSX integration.

```js
import '@grantcodes/ui/components/accordion/accordion.js';
import '@grantcodes/ui/components/tabs/tabs.js';
```
```html
<grantcodes-accordion>
  <details name="faq">
    <summary>Delivery</summary>
    <p>Within three working days.</p>
  </details>
</grantcodes-accordion>
<grantcodes-tabs label="Account sections">
  <div slot="tabs">
    <button type="button">Profile</button>
    <button type="button">Security</button>
  </div>
  <section>Profile details</section>
  <section>Security details</section>
</grantcodes-tabs>
<grantcodes-tabs variant="segmented">
  <nav slot="tabs" aria-label="Account settings">
    <a href="/account" aria-current="page">Profile</a>
    <a href="/account/security">Security</a>
  </nav>
  <section>Routed page content</section>
</grantcodes-tabs>
```

Accordion is a light-DOM component that only styles the native `<details>` children you write; it needs no JS to work. Each details starts with a `<summary>`; use `open` to start expanded, and a shared `name` to keep only one open. Toggle state lives on the native details (`toggle` event, `open` property). There is no AccordionItem: `grantcodes-accordion-item` was removed. `--g-accordion-content-padding` (default `--g-spacing-md`) pads each disclosure's content; set `0` so a `grantcodes-scroll-fade` fills it and carries the padding itself. Load `styles/all.css` for its styles.

Tabs is light DOM: write a `slot="tabs"` element with one `<button>` per panel, then the panels as direct children in the same order. The component sets `role` (tablist/tab/tabpanel), ids, `aria-controls`/`aria-labelledby`, `aria-selected`, a roving `tabindex` and `hidden` on the other panels; don't write those yourself. `label` names the tab list. `selected` (index, default 0) picks the tab, as an attribute for the first render or a property later. Arrow keys (mirrored in RTL), Home and End move focus; Enter, Space or a click selects and fires `change` with { selected }. Tabs and panels added later are linked automatically. Without JS the tab row is hidden and the panels show stacked. `grantcodes-tab`, `grantcodes-tabs-button` and the `activeTab` property are gone.

When each tab is its own URL (the router renders the content), make the `slot="tabs"` element a `<nav>` of `<a>` children with its own `aria-label`, and put `aria-current="page"` on the current link. Tabs then adds no roles, `aria-selected`, roving `tabindex`, arrow keys or panel hiding: the links keep the normal Tab order, the other children are just the page content, and it works without JS. `variant="segmented"` (default `underline`) draws a tinted padded track with the selected tab or current link raised; inner corners nest inside the track's. Both modes take it. The track fits its items in equal columns; give the `slot="tabs"` element `inline-size: 100%` to fill the row.

In React write `grantcodes-accordion` and `grantcodes-tabs` with their native children directly.

Give sections useful titles and Tabs (or its `<nav>`) a meaningful label. Use ARIA tabs only for in-page panels, never for links between pages. Keep focusable content in active panels, test keyboard activation, and do not put unrelated children directly in Tabs. No declared parts. Accordion uses spacing/border/background semantic tokens; Tabs uses `--g-color-border-default`, `--g-color-content-default`, `--g-color-primary-100`, `--g-color-primary-200`, `--g-color-primary-500`, `--g-spacing-md`, and for `segmented` `--g-color-background-default`, `--g-spacing-xs`, `--g-border-radius-md`, `--g-box-shadow-sm`.
