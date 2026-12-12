# Button and ButtonGroup

Use Button for an action, or `href` for navigation. Use ButtonGroup for related actions; it is not a selection model or ARIA toolbar.

```js
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/components/button/button.js';
import '@grantcodes/ui/components/button-group/button-group.js';
```
```html
<grantcodes-button-group variant="spaced" aria-label="Document actions">
  <grantcodes-button type="submit">Save</grantcodes-button>
  <grantcodes-button href="/documents" variant="ghost">Cancel</grantcodes-button>
</grantcodes-button-group>
```

Button is a light-DOM Elena primitive: it renders a native `<button>`, or an `<a>` when `href` is set, inside the host. Its styles come from `styles/all.css` (or `styles/components.css`), not from the JS. Before the script loads, the host already has the button's look and size.

Props (attributes of the same name): `color="primary|secondary|neutral|danger|inherit"` (`inherit` follows the surrounding text colour), `variant="solid|outline|ghost"`, `size="sm|md|lg"`, `disabled`, `block`, `round` (an icon-only button becomes a circle), `label` (rendered as `aria-label`; required for icon-only buttons), `href`, `target`, `rel` (`target="_blank"` without `rel` gets `noopener noreferrer`), `download`, `type` (default `button`), `name`, `value`, `form`, `commandfor`, `command`, `popovertarget`, `popovertargetaction`, and ARIA state rendered onto the inner control: `controls`, `expanded`, `haspopup`, `pressed`, `current`. Do not put `aria-*` on the host: it has no role.

Content is the text child, read once, plus an `icon` SVG string shown before it. An icon with no text makes a square button. There are no slots: other children are replaced when the button renders. In a framework, pass changing text through the `text` property (React: `text={label}`), never as changing children, and never render framework components inside the button.

```html
<grantcodes-button icon='<svg viewBox="0 0 24 24" aria-hidden="true">…</svg>'>Save</grantcodes-button>
<grantcodes-button icon='<svg …>…</svg>' label="Close" variant="ghost"></grantcodes-button>
<grantcodes-button commandfor="settings" command="show-modal">Settings</grantcodes-button>
```

Because the control is native and in the same tree, forms, implicit submission, `fieldset[disabled]`, `form=`, invoker commands and popover targets all work without extra code. A disabled link drops its href and sets `aria-disabled`. `click`, `focus` and `blur` reach the host, and `host.focus()` focuses the control. The `icon` string is inserted as HTML: pass trusted markup only.

ButtonGroup: default `variant="joined"`, `orientation="horizontal"`; alternatives spaced/vertical. Default slot accepts buttons/links; joined corner styling targets grantcodes-button. Host defaults to group role; give it an accessible label. Tab visits each action; no arrow-key selection. Each action needs a name; for icon-only content provide accessible text inside the slot, not just a host label assumed to cross the shadow boundary.

Hooks: Button uses `--g-button-color-background`, `--g-button-color-border`, and the matching secondary/neutral/danger tokens; on brand surfaces it follows `--_surface-action`/`--_surface-content`. ButtonGroup exposes `base` and `--g-button-group-gap` (fallback `--g-spacing-sm`). Preserve focus-ring space when changing overflow.

React: use the `grantcodes-button` tag directly (React 19), with `onClick`. ButtonGroup is still available from `@grantcodes/ui/react` until it migrates.
