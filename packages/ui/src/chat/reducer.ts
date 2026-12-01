import type { ChatEvent, ChatMessage, ChatPart } from './types.js';

type ToolPart = Extract<ChatPart, { type: 'tool' }>;
type StreamPart = Extract<ChatPart, { type: 'text' | 'reasoning' }>;

/** An empty assistant reply, before its first event. */
export function assistantMessage(id: string): ChatMessage {
  return { id, role: 'assistant', parts: [], status: { type: 'running' } };
}

/** Apply one stream event to an assistant message. Pure: returns a new message. */
export function applyChatEvent(message: ChatMessage, event: ChatEvent): ChatMessage {
  switch (event.type) {
    case 'start':
      return { ...message, id: event.messageId || message.id, status: { type: 'running' } };
    case 'text-start':
    case 'reasoning-start':
      // Parts appear on their first delta, never reserved empty.
      return message;
    case 'text-delta':
    case 'reasoning-delta': {
      const kind = event.type === 'text-delta' ? 'text' : 'reasoning';
      return appendStream(message, kind, event.id, event.delta);
    }
    case 'text-end':
    case 'reasoning-end':
      return mapParts(message, (part) =>
        isStream(part) && part.id === event.id ? { ...part, streaming: false } : part,
      );
    case 'tool-start': {
      const existing = findTool(message, event.toolCallId);
      const next: ToolPart = {
        ...existing,
        type: 'tool',
        toolCallId: event.toolCallId,
        toolName: event.toolName,
        state: 'running',
        ...(event.label === undefined ? {} : { label: event.label }),
        ...(event.input === undefined ? {} : { input: event.input }),
      };
      return existing
        ? replaceTool(message, next)
        : { ...endStreams(message), parts: [...endStreams(message).parts, next] };
    }
    case 'tool-output':
      return updateTool(message, event.toolCallId, (part) => ({
        ...part,
        state: 'complete',
        output: event.output,
      }));
    case 'tool-error':
      return updateTool(message, event.toolCallId, (part) => ({
        ...part,
        state: 'error',
        errorText: event.errorText,
      }));
    case 'tool-approval-request':
      return {
        ...updateTool(message, event.toolCallId, (part) => ({
          ...part,
          state: 'approval-requested',
          approval: { id: event.approvalId, reason: event.reason },
        })),
        status: { type: 'requires-action' },
      };
    case 'data':
      return {
        ...message,
        parts: [...message.parts, { type: 'data', name: event.name, data: event.data }],
      };
    case 'finish': {
      const ended = endStreams(message);
      if (message.status.type === 'requires-action') return ended;
      const reason = event.reason ?? 'stop';
      return {
        ...ended,
        status: reason === 'stop' ? { type: 'complete' } : { type: 'incomplete', reason },
      };
    }
    case 'error':
      return {
        ...endStreams(message),
        status: { type: 'incomplete', reason: 'error', error: event.errorText },
      };
  }
}

/** Fold a whole event list into one message (stored history uses the same path as live streams). */
export function reduceChatEvents(message: ChatMessage, events: Iterable<ChatEvent>): ChatMessage {
  let current = message;
  for (const event of events) current = applyChatEvent(current, event);
  return current;
}

function isStream(part: ChatPart): part is StreamPart {
  return part.type === 'text' || part.type === 'reasoning';
}

function appendStream(
  message: ChatMessage,
  kind: StreamPart['type'],
  id: string,
  delta: string,
): ChatMessage {
  const index = message.parts.findIndex((part) => part.type === kind && part.id === id);
  if (index < 0) {
    if (!delta) return message;
    return {
      ...message,
      parts: [...message.parts, { type: kind, id, text: delta, streaming: true }],
    };
  }
  const parts = [...message.parts];
  const part = parts[index] as StreamPart;
  parts[index] = { ...part, text: part.text + delta, streaming: true };
  return { ...message, parts };
}

function endStreams(message: ChatMessage): ChatMessage {
  return message.parts.some((part) => isStream(part) && part.streaming)
    ? mapParts(message, (part) =>
        isStream(part) && part.streaming ? { ...part, streaming: false } : part,
      )
    : message;
}

function mapParts(message: ChatMessage, map: (part: ChatPart) => ChatPart): ChatMessage {
  return { ...message, parts: message.parts.map(map) };
}

function findTool(message: ChatMessage, toolCallId: string): ToolPart | undefined {
  return message.parts.find(
    (part): part is ToolPart => part.type === 'tool' && part.toolCallId === toolCallId,
  );
}

function replaceTool(message: ChatMessage, next: ToolPart): ChatMessage {
  return mapParts(message, (part) =>
    part.type === 'tool' && part.toolCallId === next.toolCallId ? next : part,
  );
}

/** An update for an unknown call creates a minimal part, so out-of-order events still show. */
function updateTool(
  message: ChatMessage,
  toolCallId: string,
  update: (part: ToolPart) => ToolPart,
): ChatMessage {
  const existing = findTool(message, toolCallId);
  if (existing) return replaceTool(message, update(existing));
  const created = update({ type: 'tool', toolCallId, toolName: 'tool', state: 'running' });
  return { ...message, parts: [...message.parts, created] };
}
