// AI-agnostic chat model. Nothing in `src/chat/` may touch the DOM: it runs on a server too.

export type ChatRole = 'user' | 'assistant';

/** Tool arguments and results as they cross the wire. */
export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export type MessageStatus =
  | { type: 'running' }
  | { type: 'complete' }
  | { type: 'incomplete'; reason: 'cancelled' | 'error' | 'length' | 'other'; error?: string }
  | { type: 'requires-action' };

export type ToolState = 'running' | 'complete' | 'error' | 'approval-requested' | 'denied';

export type ChatPart =
  | { type: 'text'; id: string; text: string; streaming?: boolean }
  | { type: 'reasoning'; id: string; text: string; streaming?: boolean }
  | {
      type: 'tool';
      toolCallId: string;
      toolName: string;
      /** Human preview, e.g. "Searching the web for …". */
      label?: string;
      state: ToolState;
      input?: JsonValue;
      output?: JsonValue;
      errorText?: string;
      approval?: { id: string; reason?: string };
    }
  | { type: 'file'; url: string; mediaType: string; filename?: string }
  | { type: 'source'; url: string; title?: string }
  | { type: 'data'; name: string; data: unknown };

export interface ChatMessage {
  id: string;
  role: ChatRole;
  parts: ChatPart[];
  status: MessageStatus;
  createdAt?: string;
}

export type ChatEvent =
  | { type: 'start'; messageId: string }
  | { type: 'text-start' | 'text-end' | 'reasoning-start' | 'reasoning-end'; id: string }
  | { type: 'text-delta' | 'reasoning-delta'; id: string; delta: string }
  | { type: 'tool-start'; toolCallId: string; toolName: string; label?: string; input?: JsonValue }
  | { type: 'tool-output'; toolCallId: string; output?: JsonValue }
  | { type: 'tool-error'; toolCallId: string; errorText: string }
  | { type: 'tool-approval-request'; toolCallId: string; approvalId: string; reason?: string }
  | { type: 'data'; name: string; data: unknown }
  | { type: 'finish'; reason?: 'stop' | 'length' | 'other' }
  | { type: 'error'; errorText: string };

/** Controller state: one request at a time. */
export type ChatState = 'idle' | 'submitted' | 'streaming' | 'ready' | 'stopped' | 'error';

export interface ChatRequest {
  threadId?: string;
  /** The new user message. */
  message: ChatMessage;
  /** The whole conversation including `message`, for stateless backends. */
  messages: ChatMessage[];
  trigger: 'submit' | 'retry';
}

export interface ChatTransport {
  send(request: ChatRequest, signal: AbortSignal): AsyncIterable<ChatEvent>;
  load?(threadId: string, signal: AbortSignal): Promise<ChatMessage[]>;
}

/** One stored conversation, as listed by `grantcodes-chat-thread-list`. */
export interface ChatThreadSummary {
  id: string;
  title: string;
  updatedAt: string;
}

/** The message's text parts joined, e.g. for titles or stateless history. */
export function messageText(message: ChatMessage): string {
  return message.parts.flatMap((part) => (part.type === 'text' ? [part.text] : [])).join('');
}

export function userMessage(text: string, id: string = crypto.randomUUID()): ChatMessage {
  return {
    id,
    role: 'user',
    parts: [{ type: 'text', id: `${id}:text`, text }],
    status: { type: 'complete' },
  };
}
