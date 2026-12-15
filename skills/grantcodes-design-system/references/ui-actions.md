# Button and ButtonGroup

Use Button to style an action (a `<button>`) or navigation (an `<a>`). Use ButtonGroup for related actions; it is not a selection model or ARIA toolbar.

```js
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/components/button/button.js';
import '@grantcodes/ui/components/button-group/button-group.js';
```
```html
<grantcodes-button-group variant="spaced" aria-label="Document actions">
  <grantcodes-button><button type="submit">Save</button></grantcodes-button>
  <grantcodes-button variant="ghost"><a href="/documents">Cancel</a></grantcodes-button>
</grantcodes-button-group>
```

Button is a CSS-only wrapper: write one native `<button>` or `<a>` inside it, with any attribute it accepts (`type`, `disabled`, `form`, `name`/`value`, `commandfor`/`command`, `popovertarget`, `href`, `target`, `rel`, `download`, `aria-*`, event handlers). The tag needs no JS and renders nothing; its styles come from `styles/all.css` (or `styles/components.css`).

Wrapper props: `color="primary|secondary|neutral|danger|inherit"` (`inherit` follows the surrounding text colour), `variant="solid|outline|ghost"`, `size="sm|md|lg"`, `block`, `round` (an icon-only button becomes a circle). Do not put native or `aria-*` attributes on the wrapper: it has no role.

An icon is a `grantcodes-icon` or an inline `<svg>`, a direct child of the `<button>`/`<a>`; it is sized to 1em. A button is icon-only, and square (a circle with `round`), when its only child element is a labelled icon: `<grantcodes-icon role="img" aria-label="Close">` (or `<svg role="img" aria-label="Close">`, or an icon with `aria-labelledby`, as `grantcodes-tooltip kind="label"` sets). The icon's label names the button, so the button needs no `aria-label`. An icon beside text is `aria-hidden="true"`, keeps the text button's height and trims the padding on its own end. CSS cannot see bare text, so one icon beside bare text trims both ends; wrap the text in a `<span>` for exact start and end padding. A disabled link is `<a aria-disabled="true">` with no `href`. In a framework the control is ordinary markup you own: change its text, attributes and children freely.

```html
<grantcodes-button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg> Save</button></grantcodes-button>
<grantcodes-button><button type="button"><span>Next</span><grantcodes-icon aria-hidden="true"><svg …></svg></grantcodes-icon></button></grantcodes-button>
<grantcodes-button variant="ghost"><button type="button"><grantcodes-icon role="img" aria-label="Close"><svg …></svg></grantcodes-icon></button></grantcodes-button>
<grantcodes-button><button type="button" commandfor="settings" command="show-modal">Settings</button></grantcodes-button>
```

Because the control is yours and native, forms, implicit submission, `fieldset[disabled]`, `form=`, invoker commands, popover targets, focus and events all work as for any button. The old `href`, `type`, `label`, `icon`, `disabled` and ARIA props are gone.

ButtonGroup: light DOM. Default `variant="joined"`, `orientation="horizontal"`; alternatives spaced/vertical. Children are grantcodes-buttons; joined rounds only the outer corners. Its group role comes from ElementInternals (no role attribute is added); give it an `aria-label`. Tab visits each action; no arrow-key selection. Each action needs a name: an icon-only button gets it from its icon's `aria-label`.

Hooks: Button uses `--g-button-color-background`, `--g-button-color-border`, and the matching secondary/neutral/danger tokens; on brand surfaces it follows `--_surface-action`/`--_surface-content`. ButtonGroup exposes `--g-button-group-gap` (fallback `--g-spacing-sm`). Preserve focus-ring space when changing overflow.

React: write `<grantcodes-button><button onClick={…}>…</button></grantcodes-button>`; the handler and state go on your button. Write `grantcodes-button-group` the same way.
