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
    <input type="file" name="attachment" aria-label="Attachment" placeholder="Choose a file" />
  </grantcodes-dropzone>
  <button type="submit">Save</button>
</form>
```

FormField is a light-DOM composite with no properties: you write every part. The label is the field's first `<label>`, the control its first input/select/textarea, and help and error are `slot="help"` and `slot="error"` children. A checkbox or radio written before its label sits on one row with it. For a group, put a `<fieldset>` with a `<legend>` inside the field, nest one FormField per option, and give the outer field the group's help and error; they describe the fieldset. Give radios a shared native name and distinct values.

The field gives the control an id if it has none, points a separate label at it with `for` (a label wrapping the control is left alone), and keeps `aria-describedby` (error first, then your own ids, then help) and `aria-invalid` in sync as children change. The error shows whenever its element is present and not empty: render it when the field is invalid (server or client). An error element does not call setCustomValidity or stop submission; application/native validation owns validity. Use native events on controls; there is no value/change API on FormField.

Dropzone requires a direct input[type=file] present at first update and throws without one outside tests. Native input owns files, accept, multiple, change and upload logic. `fullscreenOnDrag` is a boolean property (HTML attribute `fullscreenondrag`); it only expands the visual drop surface. It does not upload files or emit a custom files event. Preserve keyboard access and a control name; placeholder is not a label.

In React use the `grantcodes-form-field` tag directly and render the error element conditionally; Dropzone is still exported from `@grantcodes/ui/react` until it migrates. Load `styles/all.css` for the field's layout. No declared parts. FormField uses `--g-spacing-xs`, `--g-spacing-sm`, `--g-color-content-utility-error`; native controls use base CSS and form tokens. Dropzone uses `--g-color-border-default`, `--g-color-background-subtle`, `--g-spacing-xl` and focus-ring tokens.
