# List, tables and description lists

Use List + ListItem for rows of things: tasks, feeds, posts, channel navigation. Use a native `<table>` for data with columns that should line up, and `<dl>` for key/value details. Tables, `<dl>` and `<kbd>` are styled by `@grantcodes/ui/styles/base.css`; there is no table component.

```js
import '@grantcodes/ui/components/list/list.js';
```
```html
<grantcodes-list>
  <grantcodes-list-item>
    <grantcodes-avatar slot="start" initials="TÇ" size="small"></grantcodes-avatar>
    <a href="/feeds/tantek">tantek.com</a>
    <span slot="description">Feed · Updated 4 hours ago</span>
    <grantcodes-button slot="end" size="sm" variant="ghost"><button type="button"><grantcodes-icon role="img" aria-label="Unfollow tantek.com"><svg …></svg></grantcodes-icon></button></grantcodes-button>
  </grantcodes-list-item>
</grantcodes-list>
```

List and ListItem are light-DOM components; nothing is rendered for you. Region markers on ListItem children: `slot="start"` (avatar, icon, checkbox, time), `slot="description"` (a wrapping row under the title; pair a `<span>` with badges), `slot="end"` (actions, counts). Content without a slot is the title: text or **one** element.

A link as the title (`<a href>` without a slot) is stretched over the whole row, so the row is clickable, and native or `grantcodes-button`/`grantcodes-dropdown` controls in the other regions stay clickable above it. Put `aria-current="page"` on that link to highlight the current row. There are no `href`, `target`, `rel` or `current` properties and no parts.

List `plain` removes the dividers; use it for navigation and wrap the list in `<nav aria-label="…">`. List and ListItem get `list`/`listitem` roles through ElementInternals (no role attributes), so do not wrap them in `<ul>`/`<li>`. No custom events. In React write the tags directly.

Tables: write semantic markup (`caption`, `thead`, `th scope`); outer cells are flush with surrounding text, header cells are small and subtle, numbers use tabular figures. Wrap a wide table in `<div tabindex="0" role="region" aria-label="…" style="overflow-x: auto">` yourself. Keys: `<kbd>` renders a keycap; nest them for combinations (`<kbd><kbd>Ctrl</kbd>+<kbd>N</kbd></kbd>`) so only the keys get caps. `<dl>` is a two-column grid; `<div>` groups inside it are supported.
