# Chat

Use for an AI chat UI over any backend. The DOM-free core is `@grantcodes/ui/chat`; the components only render its state. Not a messaging/inbox UI.

```js
import '@grantcodes/ui/components/chat-thread/chat-thread.js';
import '@grantcodes/ui/components/chat-composer/chat-composer.js';
import '@grantcodes/ui/components/chat-thread-list/chat-thread-list.js'; // optional history
import { ChatController, readChatEventStream } from '@grantcodes/ui/chat';
```
```html
<grantcodes-chat-thread assistant="Helper" empty="Ask anything."></grantcodes-chat-thread>
<grantcodes-chat-composer placeholder="Message…"></grantcodes-chat-composer>
```

Wire one `ChatController(transport, { threadId? })` per conversation: on its `change` event copy `controller.messages` and `controller.state` to the thread and `controller.busy` to the composer's `busy`; call `send(detail.content)` on `chat-submit`, `stop()` on `chat-stop`, `retry()` on `chat-retry`, and `load(threadId)`/`clear()` to switch threads. Do not mutate messages yourself.

A transport is `{ send(request, signal): AsyncIterable<ChatEvent>, load?(threadId, signal) }`. Events: `start`, `text-start/-delta/-end`, `reasoning-start/-delta/-end`, `tool-start`, `tool-output`, `tool-error`, `tool-approval-request`, `data`, `finish`, `error`. On a server, `openAIToChatEvents(body)` maps an OpenAI chat-completions stream and `chatEventsToSSE(events)` serialises it; in the browser `readChatEventStream(response.body, signal)` reads it back. The core has no DOM dependency; the components need a browser (DOMPurify), so register them client-side.

Components:

- `grantcodes-chat-thread`: `messages`, `state`, `assistant` (default `Assistant`), `empty` (text shown without messages), `renderPart`; fires `chat-retry`. Follows the bottom unless the reader scrolls up; shows Jump to latest. Its edges fade while it scrolls (a `grantcodes-scroll-fade` inside). Give it a block size.
- `grantcodes-chat-composer`: `busy`, `placeholder`; fires `chat-submit` (`detail.content`) and `chat-stop`. Enter sends, Shift+Enter is a newline, IME composition is respected.
- `grantcodes-chat-thread-list`: `threads` (`ChatThreadSummary[]`), `selected`, `href(id)`; links only, no events.
- `grantcodes-chat-message`, `grantcodes-chat-markdown`, `grantcodes-chat-reasoning`, `grantcodes-chat-tool`: rendered by the thread; use directly only for custom layouts.

`renderPart: PartRenderer` (from `components/chat-message/chat-message.js`) returns a DOM node for a part, typically a `data` part, or `undefined` for the default; set it before `messages`, and return the same node across updates to keep its state. Opened Reasoning blocks and tool chips stay open while a reply streams. Reasoning and tool calls group into one collapsed activity block. Markdown is sanitised to a text-only allowlist (no images or raw HTML).

All seven are light-DOM Elena primitives. `assistant-name` and the `empty` slot are gone. In React write the tags and set `messages`/`renderPart` as properties.

Styling: `--g-chat-message-assistant-background`; otherwise semantic tokens (`--g-color-background-subtle`, `--g-button-color-background`, `--g-form-*`, `--g-link-color-*`). All motion stops under reduced motion.
