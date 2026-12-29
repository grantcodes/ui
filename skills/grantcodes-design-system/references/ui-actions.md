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

Wrapper props: `color="primary|secondary|neutral|danger|inherit"` (`inherit` follows the surrounding text colour), `variant="solid|outline|ghost"`, `size="sm|md|lg"`, `block`, `round` (an icon-only button becomes a circle), `flush="start|end|both"`. Do not put native or `aria-*` attributes on the wrapper: it has no role.

An icon is an inline `<svg>` inside the control, before the text; a button holding only a labelled icon (`<grantcodes-icon role="img" aria-label="Close">`) is square and takes its name from the icon. A button holding only a `grantcodes-avatar` is square too (a circle with `round`); wrap any text beside an avatar in a `<span>`. Beside bare text an icon trims both ends' padding; wrap the text in a `<span>` to trim only the icon's end. A disabled link is `<a aria-disabled="true">` with no `href`. In a framework the control is ordinary markup you own: change its text, attributes and children freely.

A ghost or icon-only button that starts or ends a row (an app bar, a toolbar, a list row) looks indented, because its padding and border are invisible until hover. `flush="start"`, `"end"` or `"both"` pulls that end out by exactly its padding and border at every size, so the icon or text lines up with the content beside it; the button keeps its size and its hover fill and focus ring reach past the edge, so the container needs about 4px of padding (or no clipping) beyond the button's padding. Opt in per button; no container applies it. A dialog or card header already trims its own end padding for the close button, so leave flush off there.

```html
<grantcodes-button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg> Save</button></grantcodes-button>
<grantcodes-button variant="ghost"><button type="button"><grantcodes-icon role="img" aria-label="Close"><svg …></svg></grantcodes-icon></button></grantcodes-button>
<grantcodes-button><button type="button" commandfor="settings" command="show-modal">Settings</button></grantcodes-button>
```

Because the control is yours and native, forms, implicit submission, `fieldset[disabled]`, `form=`, invoker commands, popover targets, focus and events all work as for any button. The old `href`, `type`, `label`, `icon`, `disabled` and ARIA props are gone.

ButtonGroup: light DOM. Default `variant="joined"`, `orientation="horizontal"`; alternatives spaced/vertical. Children are grantcodes-buttons; joined rounds only the outer corners. Its group role comes from ElementInternals (no role attribute is added); give it an `aria-label`. Tab visits each action; no arrow-key selection. Each action needs a name: an icon-only button gets it from its icon.

Hooks: Button uses `--g-button-color-background`, `--g-button-color-border`, and the matching secondary/neutral/danger tokens; outline text and border and ghost text use `--g-button-color-outline` (and `--g-button-{secondary,neutral,danger}-color-outline`), a content colour that keeps 4.5:1 on the page; ghost and outline hover and pressed fills use `--g-color-background-tint-hover`/`-active`; on brand surfaces it follows `--_surface-action`/`--_surface-content`. ButtonGroup exposes `--g-button-group-gap` (fallback `--g-spacing-sm`). Preserve focus-ring space when changing overflow.

React: write `<grantcodes-button><button onClick={…}>…</button></grantcodes-button>`; the handler and state go on your button. Write `grantcodes-button-group` the same way.
