# Chat message

`grantcodes-chat-message` renders one `ChatMessage`; `grantcodes-chat-thread` creates them. Part of the [chat kit](../../chat/README.md).

## Contract

- `message` is the message; `assistant` (default `Assistant`) names assistant replies.
- User text renders as plain text. Assistant text renders as sanitised Markdown.
- Each run of reasoning and tool calls becomes one activity: one collapsed Reasoning block and one row of tool chips.
- Typing dots show until the first part arrives; a stopped or failed reply gets a status note.
- `renderPart` (type `PartRenderer`) overrides any part, such as a custom `data` part, with a DOM node; return `undefined` for the default. It runs on every update: return the same node to keep its state.
- Parts are kept as elements across updates, so an opened Reasoning or tool chip stays open while the reply streams.
- `--g-chat-message-assistant-background` sets the assistant bubble's background.
