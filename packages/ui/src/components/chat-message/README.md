# Chat message

`grantcodes-chat-message` renders one `ChatMessage`; `grantcodes-chat-thread` creates them. Part of the [chat kit](../../chat/README.md).

## Contract

- `message` is the message; `assistant-name` (default `Assistant`) names assistant replies.
- User text renders as plain text. Assistant text renders as sanitised Markdown.
- Each run of reasoning and tool calls becomes one activity: one collapsed Reasoning block and one row of tool chips.
- Typing dots show until the first part arrives; a stopped or failed reply gets a status note.
- `renderPart` (type `PartRenderer`) overrides any part, such as a custom `data` part; return `undefined` for the default.
- `--g-chat-message-assistant-background` sets the assistant bubble's background.
