# Chat thread list

`grantcodes-chat-thread-list` lists past conversations as links. Part of the [chat kit](../../chat/README.md).

```js
list.threads = [{ id: 'a', title: 'Release plan', updatedAt: '2026-05-02T09:30:00Z' }];
list.selected = 'a';
list.href = (id) => `/chat/${id}`;
```

## Contract

- `threads` is `ChatThreadSummary[]`; an empty title reads `Untitled`.
- `selected` marks one link `aria-current="page"`.
- `href` builds each link; the default is `?thread=<id>`. It emits no events: navigation belongs to the app.
