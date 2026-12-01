# Chat markdown

`grantcodes-chat-markdown` renders streamed Markdown. Part of the [chat kit](../../chat/README.md).

```html
<grantcodes-chat-markdown streaming></grantcodes-chat-markdown>
```

## Contract

- `text` is the Markdown; `streaming` shows a caret and repairs the unfinished last block with `remend`.
- Finished blocks render once and are cached; only the last block re-renders while streaming (`StreamingMarkdown`, `markdownBlocks`, `renderBlock` are exported from `markdown.js`).
- Output is sanitised with DOMPurify to a text-only allowlist: no images, iframes, styles, event handlers or `javascript:` links. DOMPurify needs a browser DOM.
