# Popover

`grantcodes-popover` reveals interactive content anchored to one interactive trigger.

```html
<grantcodes-popover placement="bottom-start">
  <grantcodes-button slot="trigger">Edit profile</grantcodes-button>
  <form slot="panel"><label>Name <input /></label><button>Save</button></form>
</grantcodes-popover>
```

```tsx
const [open, setOpen] = useState(false);

<grantcodes-popover open={open} ontoggle={(event) => setOpen(event.detail.open)}>
  <button slot="trigger">Edit profile</button>
  <div slot="panel"><button>Save</button></div>
</grantcodes-popover>;
```

## Contract

- You write the trigger (`slot="trigger"`: a button or grantcodes-button) and the panel (`slot="panel"`). The component makes the panel an auto popover and points the trigger's `popovertarget` at it; it never moves either.
- `open` is reflected, defaults to `false`, and follows the panel however it opens or closes.
- `placement` accepts `bottom-start`, `bottom-end`, `top-start`, and `top-end`; the default is `bottom-start`.
- A bubbling, composed `toggle` CustomEvent emits `{ open }` on every change.

Opening moves focus to the first eligible control in the panel, or the panel itself. Toggling, Escape, outside-click dismissal, `aria-expanded` on the trigger and focus return all come from the browser's native popover. It is positioned with CSS anchor positioning and `position-try-fallbacks`; without anchor positioning it keeps the browser's centred popover placement.
