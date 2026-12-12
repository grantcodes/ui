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
<grantcodes-notice variant="warning" title="Unsaved changes">Save before leaving.</grantcodes-notice>
<grantcodes-toast-container position="bottom-right">
  <grantcodes-toast variant="success" title="Saved" duration="5000" position="bottom-right">Your changes are saved.</grantcodes-toast>
</grantcodes-toast-container>
<grantcodes-badge variant="neutral">Draft</grantcodes-badge>
<grantcodes-loading>Saving changes</grantcodes-loading>
```

- Notice: variant info/success/warning/error (info default), title, **dismissable** false (spelling differs from Toast). Default slot renders within a paragraph; prefer phrasing content. Dismiss removes the host, with no dismiss event. It is an aside, not an automatic live region.
- Toast: same four variants; title, duration (5000 ms; 0 disables timer), position (top/bottom × left/center/right), **dismissible** true. Default slot is message. Hover/focus pauses the timer. `dismiss` bubbles/composes without detail just before host removal; a focused toast returns focus to where it came from first. A standalone Toast uses role alert for errors and role status otherwise; inside a ToastContainer it has no role and the container announces it. Toasts fade and slide in with CSS; dismissing fades them out and collapses their row before removal (instant under reduced motion). Avoid inaccessible time limits for essential information.
- ToastContainer: position default top-right, default slot holds Toasts. Renders alert and status live regions up front and announces each newly added direct-child Toast's title and text there (errors assertively). Keep one container mounted and add Toasts to it, rather than mounting the container with its first Toast. No push/add/toast service API. Set matching position on contained toasts. React Toast's onDismiss must remove it from application state too.
- Badge: light DOM, no JS needed. variant primary/success/warning/danger/info/neutral (neutral default; `error` is now `danger`); reflected `size` `sm`/`md` (`md` default; `sm` is one type-scale step down with a smaller radius, for dense lists and inline summaries); default slot holds text, with an optional inline `grantcodes-icon` (separate it with a space). A single character renders as a 2em square, so counts in a column line up; longer text grows wider. No click/selection/live-region behaviour. Convey meaning in text, not colour alone.
- Loading: light DOM. Text inside is visually hidden and announced as the status; without text it is called “Loading”. Its status role and busy state come from ElementInternals (no role attribute is added), so they need the script; remove the element when finished. No progress value API.

In React write `grantcodes-badge` and `grantcodes-loading` tags directly. React exports Notice, Toast, ToastContainer. Only Toast maps onDismiss. Set default-true dismissible via a real boolean/property.

No declared parts. Toast reuses Notice's variant styles: both consume `--g-color-background-utility-*` and `--g-color-content-utility-*`; Toast adds `--g-box-shadow-lg`. Badge uses `--g-color-utility-*` with paired content tokens and neutral background/content roles. Loading uses `--g-color-primary-500` and `--g-color-background-shimmer`.
