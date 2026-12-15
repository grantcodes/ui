# Popover

Use for arbitrary interactive anchored content, not an action menu or modal. [Dropdown](ui-dropdown.md) supplies menu keyboard semantics; [Tooltip](ui-tooltip.md) is noninteractive.

```js
import '@grantcodes/ui/components/popover/popover.js';
```
```html
<grantcodes-popover placement="bottom-end">
  <grantcodes-button slot="trigger"><button type="button">Filters</button></grantcodes-button>
  <div slot="panel">
    <label><input type="checkbox" name="archived" /> Include archived</label>
  </div>
</grantcodes-popover>
```

A light-DOM component: you write the trigger (`slot="trigger"`) and the panel (`slot="panel"`). The panel becomes a native auto popover the trigger toggles through `popovertarget`, so toggling, Escape, outside clicks, the trigger's `aria-expanded` and focus return are the browser's. The panel stays hidden until the script runs; write `popover` on it and `popovertarget` on the trigger to toggle it without JS. Opening focuses the first focusable control in the panel, or the panel. Properties: `open` (false; follows the panel), `placement` bottom-start (default), bottom-end, top-start, top-end, positioned with CSS anchor positioning and flipping when there is no room (centred by the browser where anchor positioning is unsupported). The panel is not a dialog or menu and does not trap focus.

`toggle` bubbles with `detail: { open }` on every change. Motion uses `--g-animation-move-quick` (enter), `--g-animation-fade-quick` (exit) and `--g-animation-ease`; reduced motion disables it; closing animates out in Chromium and is instant in Safari and Firefox. In React write the tags directly. No declared parts; `--g-popover-inline-size` and `--g-popover-max-inline-size` size the panel, and `margin-block` on it sets the gap to the trigger. Never set `display` on the panel (it overrides the closed state's `display: none`, leaving a hidden but focusable box); lay out an inner wrapper instead. Tokens include `--g-color-background-default`, `--g-color-border-default`, `--g-border-radius-md`, `--g-spacing-md`, `--g-box-shadow-md` (the same shadow as the dropdown menu).
