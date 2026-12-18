# Chat thread

`grantcodes-chat-thread` renders a conversation and follows new content while the reader is at the bottom. Part of the [chat kit](../../chat/README.md).

```html
<grantcodes-chat-thread assistant="Helper" empty="Ask anything."></grantcodes-chat-thread>
```

## Contract

- `messages` (`ChatMessage[]`) and `state` (`ChatState`) come from a `ChatController`; `assistant` defaults to `Assistant`.
- `renderPart` overrides one part with a DOM node; return `undefined` to keep the default rendering. Set it before `messages`.
- `empty` is the text shown while there are no messages.
- In `error` or `stopped` state a Retry button fires a bubbling, composed `chat-retry` (React `onChatRetry`).
- Only scrolling up leaves the bottom; a Jump to latest button returns to it, and your own new message always does. A `ResizeObserver` keeps the view at the bottom while Markdown lays out or a closed popover opens.
- Give it a block size (for example a grid row); it scrolls internally in a `grantcodes-scroll-fade`, so its edges fade while there is more to scroll (the bottom one only once you scroll up).
