# FormField and Dropzone

Use FormField to lay out and link a label, a native input/select/textarea, help and an error. It is not a value-holding input component.

```js
import '@grantcodes/ui/components/form-field/form-field.js';
import '@grantcodes/ui/components/dropzone/dropzone.js';
```
```html
<form>
  <grantcodes-form-field>
    <label>Email</label>
    <input type="email" name="email" autocomplete="email" required />
    <p slot="help">For receipts only</p>
  </grantcodes-form-field>
  <grantcodes-form-field>
    <input type="checkbox" name="updates" />
    <label>Updates</label>
  </grantcodes-form-field>
  <grantcodes-dropzone>
    <input type="file" name="attachment" aria-label="Attachment" />
    <p>Drop a file or click to choose one</p>
  </grantcodes-dropzone>
  <button type="submit">Save</button>
</form>
```

FormField is a light-DOM composite with no properties: you write every part. The label is the field's first `<label>`, the control its first input/select/textarea, and help and error are `slot="help"` and `slot="error"` children. A checkbox or radio written before its label sits on one row with it. For a group, put a `<fieldset>` with a `<legend>` inside the field, nest one FormField per option, and give the outer field the group's help and error; they describe the fieldset. Give radios a shared native name and distinct values.

The field gives the control an id if it has none, points a separate label at it with `for` (a label wrapping the control is left alone), and keeps `aria-describedby` (error first, then your own ids, then help) and `aria-invalid` in sync as children change. The error shows whenever its element is present and not empty: render it when the field is invalid (server or client). An error element does not call setCustomValidity or stop submission; application/native validation owns validity. Use native events on controls; there is no value/change API on FormField.

Native selects are styled by `base.css`. Where the browser supports customizable select (`appearance: base-select`: Chrome/Edge 135+, Safari 27), a single select gets a themed button and picker: the library chevron (flipped while open), a theme surface and border, and a checkmark on the selected option. Elsewhere, Firefox included, it keeps the native picker with the same chevron. It fills its container like the other inputs; set an `inline-size` for a narrower one; a selected option too long for it stays on one line and ends in an ellipsis (the picker's options still wrap). You may put a `<button><selectedcontent></selectedcontent></button>` first inside it for a custom button. Multi-selects keep the native list box.

Dropzone is light DOM: a direct `input[type=file]`, which covers the whole zone invisibly, plus your visible prompt. Native input owns files, accept, multiple, change and upload logic. `fullscreen` (was `fullscreenOnDrag`) grows the zone to fill the viewport while files are dragged over the page; it does not upload files or emit a custom files event. Preserve keyboard access and a control name.

In React use the `grantcodes-form-field` tag directly and render the error element conditionally; write `grantcodes-dropzone` the same way. Load `styles/all.css` for the field's layout. No declared parts. FormField uses `--g-spacing-xs`, `--g-spacing-sm`, `--g-color-content-utility-error`; native controls use base CSS and form tokens. Dropzone uses `--g-color-border-default`, `--g-color-background-subtle`, `--g-spacing-xl` and focus-ring tokens.
