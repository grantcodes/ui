// DOM-free stream helpers: usable in the browser and on a server.
import type { ChatEvent, JsonValue } from './types.js';

export interface SSEFrame {
  event?: string;
  data: string;
}

/** Split an SSE byte stream into frames (LF or CRLF, fragmented UTF-8). */
export async function* readSSE(
  body: ReadableStream<Uint8Array>,
  signal?: AbortSignal,
): AsyncGenerator<SSEFrame> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const cancel = () => void reader.cancel().catch(() => {});
  signal?.addEventListener('abort', cancel, { once: true });
  let buffer = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() ?? '';
      for (const block of blocks) {
        const frame = parseFrame(block);
        if (frame) yield frame;
      }
    }
    buffer += decoder.decode();
    const last = parseFrame(buffer);
    if (last) yield last;
  } finally {
    signal?.removeEventListener('abort', cancel);
    reader.releaseLock();
  }
}

function parseFrame(block: string): SSEFrame | undefined {
  let event: string | undefined;
  const data: string[] = [];
  for (const line of block.split(/\r?\n/)) {
    if (line.startsWith('event:')) event = line.slice(6).trim();
    else if (line.startsWith('data:')) data.push(line.slice(5).replace(/^ /, ''));
  }
  return data.length ? { event, data: data.join('\n') } : undefined;
}

/** Serialise events as SSE (`data: <json>` frames, then `data: [DONE]`). A thrown error becomes an `error` event. */
export function chatEventsToSSE(events: AsyncIterable<ChatEvent>): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const iterator = events[Symbol.asyncIterator]();
  return new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await iterator.next();
        if (done) {
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
          return;
        }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(value)}\n\n`));
      } catch (error) {
        const errorText = error instanceof Error ? error.message : 'The reply failed';
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ type: 'error', errorText })}\n\ndata: [DONE]\n\n`,
          ),
        );
        controller.close();
      }
    },
    async cancel() {
      await iterator.return?.();
    },
  });
}

/** Read a `chatEventsToSSE` stream. Malformed frames and a missing `[DONE]` end it with an `error` event. */
export async function* readChatEventStream(
  body: ReadableStream<Uint8Array>,
  signal?: AbortSignal,
): AsyncGenerator<ChatEvent> {
  for await (const frame of readSSE(body, signal)) {
    if (frame.data === '[DONE]') return;
    let event: ChatEvent;
    try {
      event = JSON.parse(frame.data) as ChatEvent;
    } catch {
      yield { type: 'error', errorText: 'The server sent an invalid chat event' };
      return;
    }
    if (!event || typeof event !== 'object' || typeof event.type !== 'string') {
      yield { type: 'error', errorText: 'The server sent an invalid chat event' };
      return;
    }
    yield event;
  }
  if (!signal?.aborted)
    yield { type: 'error', errorText: 'The connection closed before the reply finished' };
}

export interface OpenAIStreamOptions {
  /** Named SSE events (`event: <name>`), e.g. vendor tool progress → chat events. */
  onEvent?: (name: string, data: unknown) => ChatEvent[];
  signal?: AbortSignal;
}

interface OpenAIChunk {
  id?: string;
  error?: { message?: string } | string;
  choices?: Array<{
    delta?: {
      content?: string | null;
      reasoning_content?: string | null;
      reasoning?: string | null;
      tool_calls?: Array<{
        index: number;
        id?: string;
        function?: { name?: string; arguments?: string };
      }>;
    };
    finish_reason?: string | null;
  }>;
}

/** Map an OpenAI `/v1/chat/completions` stream to chat events. */
export async function* openAIToChatEvents(
  body: ReadableStream<Uint8Array>,
  options: OpenAIStreamOptions = {},
): AsyncGenerator<ChatEvent> {
  let block: { kind: 'text' | 'reasoning'; id: string } | undefined;
  let blocks = 0;
  let started = false;
  let finished = false;
  const calls = new Map<number, { id: string; name: string; args: string; announced: boolean }>();

  function* write(kind: 'text' | 'reasoning', delta: string): Generator<ChatEvent> {
    if (!delta) return;
    if (block?.kind !== kind) {
      yield* closeBlock();
      block = { kind, id: `${kind}-${blocks++}` };
      yield { type: `${kind}-start`, id: block.id };
    }
    yield { type: `${kind}-delta`, id: block.id, delta };
  }
  function* closeBlock(): Generator<ChatEvent> {
    if (block) yield { type: `${block.kind}-end`, id: block.id };
    block = undefined;
  }
  function* flushCalls(): Generator<ChatEvent> {
    for (const call of calls.values()) {
      if (!call.announced)
        yield {
          type: 'tool-start',
          toolCallId: call.id,
          toolName: call.name,
          input: parseArgs(call.args),
        };
    }
    calls.clear();
  }

  let done = false;
  for await (const frame of readSSE(body, options.signal)) {
    if (frame.data === '[DONE]') {
      done = true;
      break;
    }
    let payload: unknown;
    try {
      payload = JSON.parse(frame.data);
    } catch {
      yield { type: 'error', errorText: 'The agent sent an invalid chat event' };
      return;
    }
    if (frame.event) {
      const events = options.onEvent?.(frame.event, payload) ?? [];
      if (events.length) yield* closeBlock();
      yield* events;
      continue;
    }
    const chunk = payload as OpenAIChunk;
    if (chunk.error) {
      const errorText =
        typeof chunk.error === 'string'
          ? chunk.error
          : chunk.error.message || 'The agent ended the reply with an error';
      yield* closeBlock();
      yield { type: 'error', errorText };
      return;
    }
    if (!started && chunk.id) {
      started = true;
      yield { type: 'start', messageId: chunk.id };
    }
    const choice = chunk.choices?.[0];
    if (!choice) continue;
    const delta = choice.delta ?? {};
    yield* write('reasoning', delta.reasoning_content ?? delta.reasoning ?? '');
    yield* write('text', delta.content ?? '');
    for (const call of delta.tool_calls ?? []) {
      const current = calls.get(call.index) ?? { id: '', name: '', args: '', announced: false };
      current.id ||= call.id ?? '';
      current.name ||= call.function?.name ?? '';
      current.args += call.function?.arguments ?? '';
      calls.set(call.index, current);
    }
    if (choice.finish_reason) {
      yield* closeBlock();
      yield* flushCalls();
      finished = true;
      yield { type: 'finish', reason: FINISH_REASONS[choice.finish_reason] ?? 'other' };
    }
  }
  yield* closeBlock();
  if (finished || options.signal?.aborted) return;
  if (done) {
    yield* flushCalls();
    yield { type: 'finish', reason: 'stop' };
    return;
  }
  yield { type: 'error', errorText: 'The agent disconnected before the reply finished' };
}

const FINISH_REASONS: Record<string, 'stop' | 'length'> = {
  stop: 'stop',
  tool_calls: 'stop',
  length: 'length',
};

/** Tool-call arguments: parsed JSON, else the raw text (e.g. a truncated stream). */
export function parseArgs(args: string): JsonValue | undefined {
  if (!args) return undefined;
  try {
    return JSON.parse(args) as JsonValue;
  } catch {
    return args;
  }
}
