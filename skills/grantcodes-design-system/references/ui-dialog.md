# Dialog

Use for a modal task/confirmation; use [Popover](ui-popover.md) for a non-modal panel.

```js
import '@grantcodes/ui/components/dialog/dialog.js';
import '@grantcodes/ui/components/button/button.js';
```
```html
<grantcodes-button commandfor="review" command="show-modal">Review</grantcodes-button>
<grantcodes-dialog>
  <dialog id="review" closedby="any">
    <header slot="header">
      <h2>Review changes</h2>
      <grantcodes-button commandfor="review" command="close" variant="ghost" color="neutral" label="Close" icon="<svg …>"></grantcodes-button>
    </header>
    <p>Check the details before continuing.</p>
    <footer slot="footer">
      <grantcodes-button commandfor="review" command="close">Done</grantcodes-button>
    </footer>
  </dialog>
</grantcodes-dialog>
```

Dialog is a light-DOM component around a native `<dialog>` you write; it never moves or adds elements. Open and close it with invoker buttons (`commandfor` + `command="show-modal"` / `"close"`; native buttons or grantcodes-button), the native API, or the `open` property. Escape always closes it; `closedby="any"` on the dialog adds light dismiss. There is no built-in close button and no `dismissible` property: write the close button yourself.

Properties: `open` (false; follows the dialog however it opens or closes), `fullscreen` (reflected; fills the viewport edge to edge with no padding, for media viewers). Region markers inside the dialog: `slot="header"` and `slot="footer"` stick to the top and bottom while the content scrolls. The dialog is named by the heading in its header (`aria-labelledby`, set when the component connects) unless you gave it `aria-label` or `aria-labelledby`. Verify initial focus and focus return.

Events: `toggle` (CustomEvent, `detail.open`) on every open and close, whatever caused it. In React write the tags directly and follow `ontoggle` to control `open`. Motion uses `--g-animation-move-quick` (enter), `--g-animation-fade-quick` (exit) and `--g-animation-ease`; reduced motion disables it; closing animates out in Chromium and is instant in Safari and Firefox. No declared parts. `--g-dialog-inline-size` (default `1200px`) sets the largest inline size. Inherited hooks include `--g-color-background-default`, `--g-color-border-default`, `--g-border-radius-md`, `--g-spacing-md`. Load `styles/all.css`.
