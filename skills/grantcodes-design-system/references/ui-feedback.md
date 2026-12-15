# Notice, Toast, Badge, and Loading

Use Notice for persistent in-flow information, Toast for transient feedback, Badge for compact status/count, Loading for ongoing work. Do not replace important persistent errors with an expiring toast.

```js
import '@grantcodes/ui/components/notice/notice.js';
import '@grantcodes/ui/components/toast/toast.js';
import '@grantcodes/ui/components/badge/badge.js';
import '@grantcodes/ui/components/loading/loading.js';
import '@grantcodes/ui/components/icon/icon.js';
```
```html
<grantcodes-notice variant="warning">
  <h2>Unsaved changes</h2>
  <p>Save before leaving.</p>
</grantcodes-notice>
<grantcodes-toast-container position="bottom-right">
  <grantcodes-toast variant="success" heading="Saved" duration="5000" position="bottom-right">Your changes are saved.</grantcodes-toast>
</grantcodes-toast-container>
<grantcodes-badge variant="neutral">Draft</grantcodes-badge>
<grantcodes-loading>Saving changes</grantcodes-loading>
```

- Notice: light DOM, no JS needed to show it. `variant` info/success/warning/danger (info default; `error` is now `danger`) sets the colours and a CSS icon. You write the heading and text. For a dismissible notice add a `slot="dismiss"` button (e.g. a ghost grantcodes-button wrapping a `<button>` whose only child is `<grantcodes-icon role="img" aria-label="Dismiss">`); clicking it fires `dismiss` and removes the notice. Its `note` role comes from ElementInternals. Not a live region.
- Toast: an Elena primitive. `variant` info/success/warning/danger (`error` is now `danger`), `heading` (was `title`), `duration` (5000 ms; 0 disables the timer), `position` (the container's, for the slide direction), `dismissible` (true; a close button). The message is the text child read once, or the `text` property: set `text` when creating toasts from script or in a framework. Hover/focus pauses the timer. `dismiss()` and the close button fade it out, collapse its row, fire `dismiss` and remove it; a focused toast returns focus to where it came from first. The visible content is hidden from assistive tech, and a visually hidden live region (`alert` for danger, `status` otherwise) receives the same text just after it exists, so it is read reliably. Avoid inaccessible time limits for essential information.
- ToastContainer: a light-DOM positioning wrapper; `position` default top-right. Keep one mounted and add Toasts to it. No push/add/toast service API.
- Badge: light DOM, no JS needed. variant primary/success/warning/danger/info/neutral (neutral default; `error` is now `danger`); reflected `size` `sm`/`md` (`md` default; `sm` is one type-scale step down with a smaller radius, for dense lists and inline summaries); default slot holds text, with an optional inline `grantcodes-icon` (separate it with a space). A single character renders as a 2em square, so counts in a column line up; longer text grows wider. No click/selection/live-region behaviour. Convey meaning in text, not colour alone.
- Loading: light DOM. Text inside is visually hidden and announced as the status; without text it is called “Loading”. Its status role and busy state come from ElementInternals (no role attribute is added), so they need the script; remove the element when finished. No progress value API.

In React write `grantcodes-badge` and `grantcodes-loading` tags directly. In React write all these tags directly; set `dismissible={false}` as a real boolean and listen for `dismiss` to remove a toast from application state.

No declared parts. Notice and Toast both consume `--g-color-background-utility-*` and `--g-color-content-utility-*`; Toast adds `--g-box-shadow-lg`. Badge uses `--g-color-utility-*` with paired content tokens and neutral background/content roles. Loading uses `--g-color-primary-500` and `--g-color-background-shimmer`.
