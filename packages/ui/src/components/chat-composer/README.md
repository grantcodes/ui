# Chat composer

`grantcodes-chat-composer` is the message field with Send and, while busy, Stop. Part of the [chat kit](../../chat/README.md).

```html
<grantcodes-chat-composer placeholder="Message…"></grantcodes-chat-composer>
```

## Contract

- `placeholder` is also the field's accessible name; it defaults to `Message…`.
- `busy` disables Send and shows Stop.
- Enter sends, Shift+Enter adds a newline, and Enter during IME composition is left alone.
- `chat-submit` (`detail.content`) fires for non-blank text and clears the field; `chat-stop` fires from Stop. Both bubble and are composed (React `onChatSubmit`, `onChatStop`).
- The field uses the shared focus ring and the `--g-form-*` tokens.
