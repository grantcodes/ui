# HTML setup

Use a browser bundler that resolves package imports. Raw HTML alone cannot resolve npm specifiers.

```js
import '@grantcodes/ui/styles/themes/grantcodes.css';
import '@grantcodes/ui/styles/all.css';
import '@grantcodes/ui/components/button/button.js';
```

```html
<grantcodes-button color="primary" variant="solid"><button type="button">Save</button></grantcodes-button>
```

The theme supplies tokens and fonts. `all.css` adds the reset, native-control styles and every component's styles (`styles/components.css`). Components have no shadow root and carry no styles of their own, so without `all.css` (or at least `styles/components.css`) they render unstyled. The map's stylesheet `@import`s MapLibre's CSS by package name, which a bundler resolves. See [theming](theming.md) before overriding either. No bundler plugin is needed.

## Registration and binding

Register only what you use, including companions listed in a family guide. `.component.js` files do not register. Most family `index.js` files re-export register files. Avoid the root barrel as a catch-all; `import '@grantcodes/ui/autoload'` instead loads each tag's register file, in its own chunk, when the tag first appears.

Components are Elena elements of three kinds:

- **Primitives** (avatar, cta, map, chat, post, …) render their own markup from props. Body copy is the text child, read once; set `text` to change it later. Do not put other children in them.
- **Composites** (dialog, dropdown, popover, tabs, sidebar, app-bar, card, …) wrap markup you write, marked with `slot="…"` attributes, and only add attributes and behaviour.
- **CSS-only tags** (button, accordion, badge, container, icon, …) only style their children.

Each prop is one lowercase word and its attribute has the same name. Strings and numbers work as attributes; arrays and objects take JSON in the attribute or a real value as a property. A boolean attribute means true even when its text is `"false"`; set the property to `false` instead. Listen with `addEventListener`. Properties may be set before the tag is defined (as with the autoloader); the component keeps them when it loads. After setting props, rendering happens in the same task; there is no `updateComplete` to await for first render.

The library targets modern, Baseline newly available features. Do not promise older-browser parity or add polyfills by default; verify the required behaviour against the consumer's browser policy.
