# Sidebar and SidebarToggle

Use for a responsive side panel: beside the page at wide sizes and a native modal drawer when compact. Use AppBar for top navigation or Dialog for a task unrelated to responsive layout.

```js
import '@grantcodes/ui/components/sidebar/sidebar.js';
```
```html
<grantcodes-sidebar-toggle for="workspace-nav"></grantcodes-sidebar-toggle>
<grantcodes-sidebar id="workspace-nav" aria-label="Workspace navigation">
  <dialog>
    <h2 slot="header">Workspace</h2>
    <nav slot="content" aria-label="Workspace"><a href="/projects">Projects</a></nav>
    <p slot="footer">Signed in</p>
  </dialog>
</grantcodes-sidebar>
```

sidebar.js defines both. Sidebar is light DOM around a native `<dialog>` you write, holding `slot="header"`, `slot="content"` (scrolls) and `slot="footer"` regions. Wide, the component opens the dialog non-modally so it sits in the layout; below `--g-sidebar-breakpoint` (default 900px) it is a drawer: hidden until open, then shown with `showModal()`, so Escape, the backdrop and focus trapping are native. The sidebar's `aria-label`/`aria-labelledby`/`aria-describedby` are copied onto the dialog. Properties `open`/`controlled` default false. `requestOpen(open, trigger?)` dispatches cancelable, bubbling `drawer-toggle` with { open }; uncontrolled, `open` follows unless cancelled; controlled, the page must set `open`. Escape and a backdrop click request a close; `trigger` gets focus back when the drawer closes. Opening the dialog another way (an invoker button, the native API) also updates `open`. `compact` reports the presentation; `sidebar-presentation-change` (non-bubbling Event) fires when it switches.

SidebarToggle is a primitive: `for` names a sidebar id in the same root, and it renders a MenuToggle wired to that sidebar, shown only while the sidebar is a drawer. `flush="start|end|both"` is passed to that MenuToggle: at the start of an app bar's logo region, `flush="start"` lines its icon up with the page content. It takes no content; for a custom trigger, use your own button and call `sidebar.requestOpen(true, button)` from its click.

In React write the tags directly and listen for `drawer-toggle`. No parts. Tokens include `--g-color-content-default`, `--g-color-background-default`, `--g-color-border-default`, `--g-spacing-md`. Size it with `--g-sidebar-width` (default 17.5rem) and `--g-sidebar-breakpoint` (default 900px); in the wide layout the width holds against wide nowrap content, so truncate long labels inside it rather than expecting the sidebar to grow.
