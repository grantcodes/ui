# Dropdown

Use for an action menu; not a select/combobox or form panel. Prefer [Popover](ui-popover.md) for mixed content.

```js
import '@grantcodes/ui/components/dropdown/dropdown.js';
```
```html
<grantcodes-dropdown placement="bottom-start">
  <grantcodes-button slot="trigger"><button type="button">Document actions</button></grantcodes-button>
  <div slot="menu">
    <button type="button">Duplicate</button>
    <a href="/documents/1/history">History</a>
    <button type="button" disabled>Archive</button>
  </div>
</grantcodes-dropdown>
```

A light-DOM component: you write the trigger (`slot="trigger"`: a button, or a grantcodes-button wrapping one) and the menu (`slot="menu"`), whose direct buttons and links are the items. There is no DropdownItem. The component makes the menu a native auto popover that the trigger toggles through `popovertarget` (so toggling, Escape, outside clicks, `aria-expanded` and focus return are the browser's), gives it `role="menu"`, gives items `role="menuitem"` and `tabindex="-1"`, and sets `aria-haspopup="menu"` on the trigger. Opening focuses the first item; ArrowUp/Down, Home and End move between enabled items, and ArrowUp/Down on the trigger open it. The menu stays hidden until the script runs; write `popover` on it and `popovertarget` on the trigger to toggle it without JS. `open` (false) follows the menu; placement bottom-start (default), bottom-end, top-start, top-end, flipping when there is no room.

Events: `select` (`detail.item`) when an item is clicked, after which the menu closes; `toggle` (`detail.open`) on every open and close. Handle each item's own `click` for its action. Motion uses `--g-animation-move-quick` (enter), `--g-animation-fade-quick` (exit) and `--g-animation-ease`; reduced motion disables it; closing animates out in Chromium and is instant in Safari and Firefox. In React write the tags directly. No declared parts. Never set `display` on the menu (it overrides the closed state's `display: none`); style an inner wrapper or the items. Tokens include `--g-color-background-default`, `--g-color-content-default`, `--g-color-background-tint-hover`/`-active` (item hover and pressed fills, the same as ghost buttons), `--g-color-content-disabled`, `--g-box-shadow-md` (the same shadow as the popover panel), and focus-ring tokens.
