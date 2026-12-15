# Dialog

Use for a modal task/confirmation; use [Popover](ui-popover.md) for a non-modal panel.

```js
import '@grantcodes/ui/components/dialog/dialog.js';
import '@grantcodes/ui/components/button/button.js';
```
```html
<grantcodes-button><button type="button" commandfor="review" command="show-modal">Review</button></grantcodes-button>
<grantcodes-dialog>
  <dialog id="review" closedby="any">
    <header slot="header">
      <h2>Review changes</h2>
      <grantcodes-button variant="ghost" color="neutral"><button type="button" commandfor="review" command="close"><grantcodes-icon role="img" aria-label="Close"><svg …></svg></grantcodes-icon></button></grantcodes-button>
    </header>
    <p>Check the details before continuing.</p>
    <footer slot="footer">
      <grantcodes-button><button type="button" commandfor="review" command="close">Done</button></grantcodes-button>
    </footer>
  </dialog>
</grantcodes-dialog>
```

Dialog is a light-DOM component around a native `<dialog>` you write; it never moves or adds elements. Open and close it with invoker buttons (`commandfor` + `command="show-modal"` / `"close"`; native buttons, styled or not by grantcodes-button), the native API, or the `open` property. Escape always closes it; `closedby="any"` on the dialog adds light dismiss. There is no built-in close button and no `dismissible` property: write the close button yourself.

Properties: `open` (false; follows the dialog however it opens or closes), `fullscreen` (reflected; fills the viewport edge to edge with no padding, for media viewers). Region markers inside the dialog: `slot="header"` and `slot="footer"` stick to the top and bottom while the content scrolls, and look like a card's: an h5-sized heading with the close button at the end, actions aligned to the end (a button group may be the footer itself). The dialog is named by the heading in its header (`aria-labelledby`, set when the component connects) unless you gave it `aria-label` or `aria-labelledby`. Verify initial focus and focus return.

Events: `toggle` (CustomEvent, `detail.open`) on every open and close, whatever caused it. In React write the tags directly and follow `ontoggle` to control `open`. Motion uses `--g-animation-move-quick` (enter), `--g-animation-fade-quick` (exit) and `--g-animation-ease`; reduced motion disables it; closing animates out in Chromium and is instant in Safari and Firefox. No declared parts. `--g-dialog-inline-size` (default `1200px`) sets the largest inline size; below that the dialog keeps a `--g-spacing-md` gap to each screen edge (not when `fullscreen`). Inherited hooks include `--g-color-background-default`, `--g-color-border-default`, `--g-border-radius-md`, `--g-spacing-md`. Load `styles/all.css`.
