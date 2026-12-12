# React setup

Use the [HTML/Lit setup](setup-html-lit.md) for theme, `all.css` and the Vite CSS import-attribute plugin. Wrappers register their components and pass properties through `@lit/react`. The light-DOM components (Button, Cta, FormField, Hero) are used as tags directly in React 19: import their register files, pass changing text through `text`, and render FormField's error element conditionally. The `@grantcodes/ui/react` package is going away in the next major.

```tsx
import '@grantcodes/ui/components/button/button.js';
import '@grantcodes/ui/components/form-field/form-field.js';
import { Popover, Icon } from '@grantcodes/ui/react';
import { Settings } from '@grantcodes/ui/icons/react';

export function SettingsForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <grantcodes-form-field>
        <label>Email</label>
        <input type="email" name="email" autoComplete="email" required />
        <p slot="help">Used for receipts</p>
      </grantcodes-form-field>
      <Popover onToggle={(event) => console.log(event.detail.open)}>
        <button type="button" slot="trigger"><Icon><Settings aria-hidden="true" /></Icon> Options</button>
        <p>Changes apply when saved.</p>
      </Popover>
      <grantcodes-button type="submit">Save</grantcodes-button>
    </form>
  );
}
```

The example prevents submission only to demonstrate wiring; connect the consumer's actual save action. Native React input/change/submit handlers belong on native controls/forms. Avoid effects to mirror derivable form state.

## Exact wrapper surface

Exports from `@grantcodes/ui/react`:

Accordion, AppBar, NavLink, Avatar, Badge, Breadcrumb, BreadcrumbItem, Button, ButtonGroup, Card, ChatComposer, ChatMarkdown, ChatMessage, ChatReasoning, ChatThread, ChatThreadList, ChatTool, CodePreview, Container, Countdown, Cta, Dialog, Dropdown, DropdownItem, Dropzone, FeatureList, Footer, FooterColumn, FormField, Gallery, GalleryImage, Hero, Icon, Loading, LogoCloud, MapEmbed, MapMarker, MediaText, MenuToggle, Newsletter, Notice, Pagination, Popover, Person, PostContent, PostContext, PostFooter, PostHeader, PostResponses, PostTitle, Pricing, Sidebar, SidebarToggle, SplitBar, Tab, Tabs, Testimonials, Toast, ToastContainer, Tooltip.

Also exported: the mf2 post renderers `Post`, `EntryHeader`, `EntryContexts`, `EntryMedia`, `EntryContent`, `EntryDetails`, `EntryFooter`, `EntryResponses` (plain React components, not wrappers); see [Posts](ui-post.md).

`TabsButton` is also exported but is an internal Tabs companion; do not compose it yourself. There is **no AccordionItem React wrapper**. For React disclosures prefer native `details/summary`, or explicitly integrate the registered custom component with appropriate JSX typing; do not invent an export.

`MapEmbed`, not `Map`, is the map wrapper; `MapMarker` children pin content on it. SVG components come from `@grantcodes/ui/icons/react` (Lucide React); `@grantcodes/ui/icons` contains SVG **strings**. Icon has no `name` lookup property.

## Custom event mappings

| Wrapper | React prop | DOM event / detail |
| --- | --- | --- |
| AppBar | onMenuToggle | menu-toggle / { open } |
| ChatComposer | onChatSubmit, onChatStop | chat-submit / CustomEvent<{ content: string }>; chat-stop / no payload |
| ChatThread | onChatRetry | chat-retry / no payload |
| Dialog | onToggle | toggle / CustomEvent<{ open: boolean }>; every open and close, including Escape and light-dismiss |
| Dropdown | onToggle | toggle / { open }; trigger click only, not every state change |
| DropdownItem | onSelect | select / no payload |
| Popover | onToggle | toggle / CustomEvent<{ open: boolean }> |
| Sidebar | onDrawerToggle | drawer-toggle / CustomEvent<{ open: boolean }>, cancelable |
| Toast | onDismiss | dismiss / no payload; component removes itself |

Only ChatComposer, Dialog, Popover and Sidebar explicitly type their custom-event details. Other mapped callbacks are Event-typed; narrow/cast a CustomEvent before reading detail. Dialog has no `onOpenChange`, `onClose` or `onDismiss`; use `onToggle`. Notice has no dismiss event. Do not invent wrapper callbacks.

Pass booleans as booleans: `<Dialog dismissible={false} />`. Properties such as `items`, `media`, and `tiers` on their UI wrappers are JSON strings, not Astro-style objects. SplitBar `segments` is an array. Map uses `directions-url` and `cooperativeGestures`; Countdown uses `show-seconds`, `past-message`, and unit-label hyphenated properties.

Keep React state synchronized with self-removing Toasts via `onDismiss`, and controlled Dialogs via `onToggle` (`event.detail.open`), which also fires on Escape, light-dismiss and the close button. Native slots use `slot="header"` on children.

These are browser wrappers, not evidence of Next.js SSR/RSC support. Check the consumer's renderer and client boundary rather than claiming SSR compatibility.
