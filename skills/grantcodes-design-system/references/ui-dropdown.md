# Dropdown and DropdownItem

Use for an action menu; not a select/combobox or form panel. Prefer [Popover](ui-popover.md) for mixed content.

```js
import '@grantcodes/ui/components/dropdown/dropdown.js';
```
```html
<grantcodes-dropdown placement="bottom-start">
  <button type="button" slot="trigger">Document actions</button>
  <grantcodes-dropdown-item slot="menu" id="duplicate">Duplicate</grantcodes-dropdown-item>
  <grantcodes-dropdown-item slot="menu" disabled>Archive</grantcodes-dropdown-item>
</grantcodes-dropdown>
```

The register file defines both components. Parent slots: trigger and **menu** (not content/default). Item default slot is its label; avoid nesting another interactive control in it. Parent `open` defaults false; placement defaults bottom-start (CSS supports bottom-start/end and top-start/end). Item `disabled` defaults false.

Item `select` bubbles/composes without a payload. Listen on the specific item to execute its action; selection closes the parent and restores trigger focus. Parent `toggle` carries { open } but fires on trigger click, not every close or direct property change. Do not use it as a complete controlled-state feed.

The parent sets menu/menuitem roles and manages ArrowUp/Down, Home/End and disabled-item skipping. Give the trigger a native button or a `grantcodes-button` and a clear name; with a `grantcodes-button` the dropdown sets `aria-expanded`/`aria-haspopup` on its inner control, so the host stays a single tab stop. Any other element gets `role="button"` and `tabindex="0"`. The menu is a native `popover`: outside clicks and Escape close it, and Escape returns focus to the trigger.

The menu fades and scales in; closing animates out in Chromium and is instant in Safari and Firefox. Motion uses `--g-animation-move-quick` (enter), `--g-animation-fade-quick` (exit) and `--g-animation-ease`; reduced motion disables it. React exports Dropdown and DropdownItem; mappings onToggle and onSelect are Event-typed. No declared parts. Tokens include `--g-color-background-default`, `--g-color-content-default`, `--g-color-background-subtle-hover`, `--g-color-content-disabled`, and focus-ring tokens.
