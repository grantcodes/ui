# List, tables and description lists

Use List + ListItem for rows of things: tasks, feeds, posts, channel navigation. Use a native `<table>` for data with columns that should line up, and `<dl>` for key/value details. Tables, `<dl>` and `<kbd>` are styled by `@grantcodes/ui/styles/base.css`; there is no table component.

```js
import '@grantcodes/ui/components/list/list.js';
```
```html
<grantcodes-list>
  <grantcodes-list-item href="/feeds/tantek">
    <grantcodes-avatar slot="start" initials="TÇ" size="small"></grantcodes-avatar>
    tantek.com
    <span slot="description">Feed · Updated 4 hours ago</span>
    <grantcodes-button slot="end" size="sm" variant="ghost">
      <grantcodes-icon role="img" aria-label="Unfollow tantek.com"><!-- lucide X svg --></grantcodes-icon>
    </grantcodes-button>
  </grantcodes-list-item>
</grantcodes-list>
```

ListItem slots: default (title), `start` (avatar, icon, checkbox, time), `description` (each slotted element sits in a wrapping row, so pair a `<span>` with badges), `end` (actions, counts). Text nodes cannot go in named slots; wrap them in a `<span>`.

`href` makes the whole row a link (stretched over the row, with the title as its accessible name). Native and `grantcodes-button`/`grantcodes-dropdown` controls in any slot stay clickable above it. Do not put another link in the title when `href` is set. `target`/`rel` pass through to that link. The link lives in the shadow root, so a document click handler sees the item as `event.target`; find the anchor with `event.composedPath()`, not `event.target.closest('a')`. The item delegates focus, so `item.focus()` focuses its link. `current` highlights the row and sets `aria-current="page"` on the link.

List `plain` removes the dividers; use it for navigation and wrap the list in `<nav aria-label="…">`. List and ListItem expose `list`/`listitem` roles through ElementInternals, so do not wrap them in `<ul>`/`<li>`. ListItem parts: `base`, `link`. No custom events. React exports List and ListItem.

Tables: write semantic markup (`caption`, `thead`, `th scope`); outer cells are flush with surrounding text, header cells are small and subtle, numbers use tabular figures. Wrap a wide table in `<div tabindex="0" role="region" aria-label="…" style="overflow-x: auto">` yourself. Keys: `<kbd>` renders a keycap; nest them for combinations (`<kbd><kbd>Ctrl</kbd>+<kbd>N</kbd></kbd>`) so only the keys get caps. `<dl>` is a two-column grid; `<div>` groups inside it are supported.
