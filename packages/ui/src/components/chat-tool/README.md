# Chat tool

`grantcodes-chat-tool` is a compact chip for one tool call. Part of the [chat kit](../../chat/README.md).

## Contract

- `tool` is a `tool` `ChatPart`; the chip shows its `label` or `toolName` and a state dot named Running, Done, Failed, Needs approval or Denied.
- Input, output and error text expand in a native `details`; without them the chip is static.
