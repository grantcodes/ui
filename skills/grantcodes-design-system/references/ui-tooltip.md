# Tooltip

Use for brief noninteractive text. Put essential instructions visibly on the page; use Popover for links or controls.

```js
import '@grantcodes/ui/components/tooltip/tooltip.js';
```
```html
<grantcodes-tooltip>
  <button type="button">Export</button>
  <span slot="tooltip">Downloads a CSV file</span>
</grantcodes-tooltip>
<grantcodes-tooltip kind="label">
  <grantcodes-button variant="ghost"><button type="button"><svg aria-hidden="true">…</svg></button></grantcodes-button>
  <span slot="tooltip">Share</span>
</grantcodes-tooltip>
```

A light-DOM component: you write the trigger (one focusable element, a native control, or a grantcodes-button wrapping one) and the text in a `slot="tooltip"` element. CSS shows it on hover and focus, so it works before JS. The component gives the text `role="tooltip"` and links it to the trigger as its description (`aria-describedby`), or with `kind="label"` as its name (for icon-only buttons; a lone icon in the button gets the name, so a grantcodes-button stays square). Escape hides it until the pointer or focus leaves.

Fades and scales in (`--g-animation-move-quick`, `--g-animation-fade-quick`, `--g-animation-ease`; reduced motion disables it). No open property or events. In React write the tags directly. No declared parts; inherited tokens include `--g-spacing-sm`, `--g-border-radius-md`, `--g-typography-font-size-xs`, `--g-color-primary-900`, `--g-color-primary-100`.
