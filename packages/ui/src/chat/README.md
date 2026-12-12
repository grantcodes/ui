# Chat kit

An AI-agnostic chat: a DOM-free core at `@grantcodes/ui/chat` and `grantcodes-chat-*` components that render it. Any backend works through one interface, `ChatTransport`, that yields `ChatEvent`s.

## `@grantcodes/ui/chat`

The core imports no DOM, Lit or Markdown code, so it runs in the browser and on a Node server.

| Export                                                                                                                                                          | What it does                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `ChatEvent`, `ChatMessage`, `ChatPart`, `JsonValue`, `ChatRole`, `MessageStatus`, `ToolState`, `ChatState`, `ChatRequest`, `ChatTransport`, `ChatThreadSummary` | Types                                                            |
| `userMessage(text, id?)`, `assistantMessage(id)`, `messageText(message)`                                                                                        | Build a message, read its text                                   |
| `applyChatEvent(message, event)`, `reduceChatEvents(message, events)`                                                                                           | Pure reducer: stored history and live streams take the same path |
| `groupActivity(parts, isCustom?)`                                                                                                                               | Groups each run of reasoning and tool parts into one activity    |
| `ChatController`                                                                                                                                                | Owns one conversation: send, stop, retry, load, clear            |
| `chatEventsToSSE(events)`, `readChatEventStream(body)`, `readSSE(body)`                                                                                         | SSE wire between a server and the browser                        |
| `openAIToChatEvents(body, { onEvent? })`, `parseArgs(args)`                                                                                                     | Maps an OpenAI `/v1/chat/completions` stream to `ChatEvent`s     |

### Events

A reply is a stream of `ChatEvent`s applied to one assistant message:

| Event                                                                         | Effect                                          |
| ----------------------------------------------------------------------------- | ----------------------------------------------- |
| `start { messageId }`                                                         | The reply started                               |
| `text-start/-delta/-end { id, delta? }`                                       | Answer text; a part appears on its first delta  |
| `reasoning-start/-delta/-end { id, delta? }`                                  | Reasoning text, shown collapsed                 |
| `tool-start { toolCallId, toolName, label?, input? }`                         | A tool call is running                          |
| `tool-output { toolCallId, output? }`, `tool-error { toolCallId, errorText }` | It finished or failed                           |
| `tool-approval-request { toolCallId, approvalId, reason? }`                   | The reply waits for approval                    |
| `data { name, data }`                                                         | A custom part, rendered by a `renderPart`       |
| `finish { reason? }`                                                          | `stop` completes; `length`/`other` end it early |
| `error { errorText }`                                                         | The reply failed                                |

### Transport

```ts
interface ChatTransport {
  send(request: ChatRequest, signal: AbortSignal): AsyncIterable<ChatEvent>;
  load?(threadId: string, signal: AbortSignal): Promise<ChatMessage[]>;
}
```

`request` carries the new user `message`, the earlier `messages` (for stateless backends), the `threadId` and the `trigger` (`submit` or `retry`). Honour `signal`: Stop aborts it.

`ChatController` resends quietly when the network fails (a `TypeError`) before any event arrives, after 1 s and then 3 s; once the reply has started, Retry stays manual. It emits `change` at most once per animation frame.

## Components

| Element                                                       | Role                                                                                                            |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `grantcodes-chat-thread`                                      | The conversation; follows new content while the reader is at the bottom, with a Jump to latest button and Retry |
| `grantcodes-chat-composer`                                    | The message field; Enter sends, Shift+Enter adds a newline                                                      |
| `grantcodes-chat-thread-list`                                 | Past conversations as links                                                                                     |
| `grantcodes-chat-message`, `-markdown`, `-reasoning`, `-tool` | The parts the thread renders                                                                                    |

Assistant Markdown is sanitised with DOMPurify and needs a browser DOM: register the components client-side.

## Example

Server (any framework that returns a `Response`):

```ts
import { chatEventsToSSE, openAIToChatEvents } from '@grantcodes/ui/chat';

export async function POST(request: Request) {
  const { messages } = await request.json();
  const upstream = await fetch('https://api.example.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ model: 'my-model', stream: true, messages }),
    signal: request.signal,
  });
  const events = openAIToChatEvents(upstream.body!, { signal: request.signal });
  return new Response(chatEventsToSSE(events), {
    headers: { 'content-type': 'text/event-stream' },
  });
}
```

Browser:

```html
<grantcodes-chat-thread assistant="Helper" empty="Ask anything."></grantcodes-chat-thread>
<grantcodes-chat-composer></grantcodes-chat-composer>

<script type="module">
  import '@grantcodes/ui/components/chat-thread/chat-thread.js';
  import '@grantcodes/ui/components/chat-composer/chat-composer.js';
  import { ChatController, messageText, readChatEventStream } from '@grantcodes/ui/chat';

  const controller = new ChatController({
    async *send({ messages, message }, signal) {
      const history = [...messages, message].map((item) => ({ role: item.role, content: messageText(item) }));
      const response = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ messages: history }), signal });
      yield* readChatEventStream(response.body, signal);
    },
  });

  const thread = document.querySelector('grantcodes-chat-thread');
  const composer = document.querySelector('grantcodes-chat-composer');
  controller.addEventListener('change', () => {
    thread.messages = controller.messages;
    thread.state = controller.state;
    composer.busy = controller.busy;
  });
  composer.addEventListener('chat-submit', (event) => controller.send(event.detail.content));
  composer.addEventListener('chat-stop', () => controller.stop());
  thread.addEventListener('chat-retry', () => controller.retry());
</script>
```

Render a custom `data` part by setting `renderPart` on the thread before its messages; return a DOM node, or `undefined` to keep the default rendering. It runs on every update, so return the same node to keep its state:

```ts
const lists = new Map();
thread.renderPart = (part) => {
  if (part.type !== 'data' || part.name !== 'tasks') return undefined;
  const list = lists.get(part) ?? document.createElement('my-task-list');
  lists.set(part, list);
  list.tasks = part.data;
  return list;
};
```
