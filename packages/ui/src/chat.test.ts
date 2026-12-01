import { strict as assert } from 'node:assert';
import { describe, it, mock } from 'node:test';
import {
  applyChatEvent,
  assistantMessage,
  ChatController,
  type ChatEvent,
  type ChatTransport,
  chatEventsToSSE,
  groupActivity,
  openAIToChatEvents,
  readChatEventStream,
  reduceChatEvents,
} from './chat.js';

function stream(...chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
}

async function collect<T>(items: AsyncIterable<T>): Promise<T[]> {
  const out: T[] = [];
  for await (const item of items) out.push(item);
  return out;
}

async function* from(events: ChatEvent[]): AsyncGenerator<ChatEvent> {
  yield* events;
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('applyChatEvent', () => {
  it('builds interleaved reasoning, text and tool parts, created on their first token', () => {
    const message = reduceChatEvents(assistantMessage('a'), [
      { type: 'reasoning-start', id: 'r' },
      { type: 'reasoning-delta', id: 'r', delta: 'Think' },
      { type: 'text-start', id: 't0' },
      { type: 'text-delta', id: 't0', delta: 'Look' },
      { type: 'text-delta', id: 't0', delta: 'ing' },
      { type: 'tool-start', toolCallId: 'c1', toolName: 'web_search', label: '🔎 drives' },
      { type: 'tool-output', toolCallId: 'c1' },
      { type: 'text-delta', id: 't1', delta: 'Found it' },
      { type: 'finish' },
    ]);
    assert.deepEqual(message.status, { type: 'complete' });
    assert.deepEqual(message.parts, [
      { type: 'reasoning', id: 'r', text: 'Think', streaming: false },
      { type: 'text', id: 't0', text: 'Looking', streaming: false },
      {
        type: 'tool',
        toolCallId: 'c1',
        toolName: 'web_search',
        label: '🔎 drives',
        state: 'complete',
        output: undefined,
      },
      { type: 'text', id: 't1', text: 'Found it', streaming: false },
    ]);
  });

  it('marks errors, length cut-offs and approval requests', () => {
    assert.deepEqual(
      applyChatEvent(assistantMessage('a'), { type: 'error', errorText: 'boom' }).status,
      { type: 'incomplete', reason: 'error', error: 'boom' },
    );
    assert.deepEqual(
      applyChatEvent(assistantMessage('a'), { type: 'finish', reason: 'length' }).status,
      { type: 'incomplete', reason: 'length' },
    );
    const waiting = reduceChatEvents(assistantMessage('a'), [
      { type: 'tool-start', toolCallId: 'c', toolName: 'bash' },
      { type: 'tool-approval-request', toolCallId: 'c', approvalId: 'p1' },
      { type: 'finish' },
    ]);
    assert.deepEqual(waiting.status, { type: 'requires-action' });
    assert.partialDeepStrictEqual(waiting.parts[0], {
      state: 'approval-requested',
      approval: { id: 'p1' },
    });
  });
});

describe('SSE wire', () => {
  it('round-trips events and turns a thrown error into an error event', async () => {
    const events: ChatEvent[] = [{ type: 'text-delta', id: 't', delta: 'hé' }, { type: 'finish' }];
    assert.deepEqual(await collect(readChatEventStream(chatEventsToSSE(from(events)))), events);
    async function* failing(): AsyncGenerator<ChatEvent> {
      yield { type: 'text-delta', id: 't', delta: 'x' };
      throw new Error('upstream down');
    }
    assert.deepEqual((await collect(readChatEventStream(chatEventsToSSE(failing())))).at(-1), {
      type: 'error',
      errorText: 'upstream down',
    });
  });

  it('handles CRLF and fragmented UTF-8, and reports malformed frames and a missing [DONE]', async () => {
    const ok = await collect(
      readChatEventStream(
        stream('data: {"type":"text-delta","id":"t","delta":"h', 'é"}\r\n\r\ndata: [DONE]\r\n\r\n'),
      ),
    );
    assert.deepEqual(ok, [{ type: 'text-delta', id: 't', delta: 'hé' }]);
    assert.deepEqual(await collect(readChatEventStream(stream('data: {bad}\n\n'))), [
      { type: 'error', errorText: 'The server sent an invalid chat event' },
    ]);
    assert.equal(
      (await collect(readChatEventStream(stream('data: {"type":"finish"}\n\n')))).at(-1)?.type,
      'error',
    );
  });
});

describe('openAIToChatEvents', () => {
  const chunk = (delta: object, finish: string | null = null) =>
    `data: ${JSON.stringify({ id: 'cmpl-1', choices: [{ delta, finish_reason: finish }] })}\n\n`;

  it('maps reasoning, content, named tool events and finish into separate blocks', async () => {
    const onEvent = (name: string, data: unknown): ChatEvent[] =>
      name === 'vendor.tool.progress'
        ? [{ type: 'tool-start', toolCallId: (data as { id: string }).id, toolName: 'search' }]
        : [];
    const events = await collect(
      openAIToChatEvents(
        stream(
          chunk({ reasoning_content: 'hmm' }),
          chunk({ content: 'Let me ' }),
          'event: vendor.tool.progress\ndata: {"id":"c1"}\n\n',
          chunk({ content: 'Done' }, 'stop'),
          'data: [DONE]\n\n',
        ),
        { onEvent },
      ),
    );
    const message = reduceChatEvents(assistantMessage('a'), events);
    assert.deepEqual(events[0], { type: 'start', messageId: 'cmpl-1' });
    assert.deepEqual(
      message.parts.map((part) => part.type),
      ['reasoning', 'text', 'tool', 'text'],
    );
    assert.deepEqual(message.status, { type: 'complete' });
  });

  it('assembles streamed tool_calls arguments', async () => {
    const events = await collect(
      openAIToChatEvents(
        stream(
          chunk({
            tool_calls: [{ index: 0, id: 'c1', function: { name: 'get', arguments: '{"q":' } }],
          }),
          chunk({ tool_calls: [{ index: 0, function: { arguments: '"x"}' } }] }, 'tool_calls'),
        ),
      ),
    );
    assert.ok(
      events.some(
        (event) =>
          event.type === 'tool-start' &&
          event.toolCallId === 'c1' &&
          event.toolName === 'get' &&
          JSON.stringify(event.input) === '{"q":"x"}',
      ),
    );
    assert.deepEqual(events.at(-1), { type: 'finish', reason: 'stop' });
  });

  it('reports upstream errors and a dropped connection', async () => {
    assert.deepEqual(
      (
        await collect(openAIToChatEvents(stream('data: {"error":{"message":"rate limited"}}\n\n')))
      ).at(-1),
      { type: 'error', errorText: 'rate limited' },
    );
    assert.equal(
      (await collect(openAIToChatEvents(stream(chunk({ content: 'par' }))))).at(-1)?.type,
      'error',
    );
  });
});

describe('ChatController', () => {
  const words = (...deltas: string[]): ChatEvent[] => [
    ...deltas.map((delta): ChatEvent => ({ type: 'text-delta', id: 't', delta })),
    { type: 'finish' },
  ];

  it('sends the history with the new message and ends ready', async () => {
    const requests: Parameters<ChatTransport['send']>[0][] = [];
    const controller = new ChatController(
      {
        send: (request) => {
          requests.push(request);
          return from(words('Hi', '!'));
        },
      },
      { threadId: 'th-1' },
    );
    await controller.send('Hello');
    assert.equal(controller.state, 'ready');
    assert.deepEqual(controller.messages[1].parts, [
      { type: 'text', id: 't', text: 'Hi!', streaming: false },
    ]);
    assert.partialDeepStrictEqual(requests[0], {
      threadId: 'th-1',
      trigger: 'submit',
      messages: [{ role: 'user' }],
    });
  });

  it('stops: drops an empty reply, keeps partial text as cancelled, and retries without a duplicate user turn', async () => {
    let release: () => void = () => {};
    async function* slow(signal: AbortSignal, partial: boolean): AsyncGenerator<ChatEvent> {
      if (partial) yield { type: 'text-delta', id: 't', delta: 'Partial' };
      await new Promise<void>((resolve) => {
        release = resolve;
        signal.addEventListener('abort', () => resolve());
      });
    }
    const empty = new ChatController({ send: (_request, signal) => slow(signal, false) });
    const pendingEmpty = empty.send('Hello');
    await tick();
    empty.stop();
    await pendingEmpty;
    assert.equal(empty.messages.length, 1);
    assert.equal(empty.state, 'stopped');

    const calls: string[] = [];
    const partial = new ChatController({
      send: (request, signal) => {
        calls.push(request.trigger);
        return calls.length === 1 ? slow(signal, true) : from(words('Done'));
      },
    });
    const pending = partial.send('Hello');
    await tick();
    partial.stop();
    await pending;
    assert.partialDeepStrictEqual(partial.messages[1], {
      status: { type: 'incomplete', reason: 'cancelled' },
    });
    await partial.retry();
    assert.equal(partial.messages.length, 2);
    assert.partialDeepStrictEqual(partial.messages[1].parts[0], { text: 'Done' });
    assert.deepEqual(calls, ['submit', 'retry']);
    release();
  });

  it('quietly resends after a network failure before any reply, but not once the reply has started', async () => {
    mock.timers.enable({ apis: ['setTimeout'] });
    try {
      let calls = 0;
      // biome-ignore lint/correctness/useYield: the transport fails before its first event.
      async function* dropped(): AsyncGenerator<ChatEvent> {
        throw new TypeError('Failed to fetch');
      }
      const recovers = new ChatController({
        send: () => {
          calls++;
          return calls === 1 ? dropped() : from(words('ok'));
        },
      });
      const pending = recovers.send('Hi');
      for (let index = 0; index < 10; index++) await Promise.resolve();
      mock.timers.tick(1000);
      await pending;
      assert.equal(calls, 2);
      assert.equal(recovers.state, 'ready');
      assert.equal(recovers.messages.length, 2);

      async function* cutOff(): AsyncGenerator<ChatEvent> {
        yield { type: 'text-delta', id: 't', delta: 'Half' };
        throw new TypeError('network error');
      }
      let sends = 0;
      const stops = new ChatController({
        send: () => {
          sends++;
          return cutOff();
        },
      });
      await stops.send('Hi');
      assert.equal(sends, 1);
      assert.equal(stops.state, 'error');
      assert.partialDeepStrictEqual(stops.messages[1].status, {
        type: 'incomplete',
        reason: 'error',
      });
      assert.match(JSON.stringify(stops.messages[1].status), /connection dropped/);
    } finally {
      mock.timers.reset();
    }
  });

  it('gives up after the 1 s and 3 s network retries', async () => {
    mock.timers.enable({ apis: ['setTimeout'] });
    try {
      let calls = 0;
      // biome-ignore lint/correctness/useYield: the transport fails before its first event.
      async function* dropped(): AsyncGenerator<ChatEvent> {
        throw new TypeError('Failed to fetch');
      }
      const controller = new ChatController({
        send: () => {
          calls++;
          return dropped();
        },
      });
      const pending = controller.send('Hi');
      for (const ms of [1000, 3000]) {
        for (let index = 0; index < 10; index++) await Promise.resolve();
        mock.timers.tick(ms);
      }
      await pending;
      assert.equal(calls, 3);
      assert.equal(controller.state, 'error');
    } finally {
      mock.timers.reset();
    }
  });

  it('loads a thread history, and a load failure is an error state', async () => {
    const history = [
      { id: 'u', role: 'user' as const, parts: [], status: { type: 'complete' as const } },
    ];
    const controller = new ChatController({ send: () => from([]), load: async () => history });
    await controller.load('th-2');
    assert.equal(controller.threadId, 'th-2');
    assert.deepEqual(controller.messages, history);
    assert.equal(controller.state, 'ready');
    const broken = new ChatController({
      send: () => from([]),
      load: async () => {
        throw new Error('down');
      },
    });
    await broken.load('th-3');
    assert.equal(broken.state, 'error');
  });
});

describe('groupActivity', () => {
  it('merges each run of reasoning and tools into one activity, split only by answer text or custom parts', () => {
    const r = (id: string) => ({ type: 'reasoning' as const, id, text: id });
    const tool = (toolCallId: string) => ({
      type: 'tool' as const,
      toolCallId,
      toolName: 't',
      state: 'complete' as const,
    });
    const text = (id: string) => ({ type: 'text' as const, id, text: id });
    const data = { type: 'data' as const, name: 'x', data: 1 };
    const groups = groupActivity(
      [r('r1'), tool('a'), tool('b'), r('r2'), text('answer'), tool('c'), data],
      (part) => part.type === 'data',
    );
    assert.deepEqual(
      groups.map((group) =>
        'kind' in group
          ? `activity(${group.reasoning.map((p) => p.id)}|${group.tools.map((p) => p.toolCallId)})`
          : group.type,
      ),
      ['activity(r1,r2|a,b)', 'text', 'activity(|c)', 'data'],
    );
  });
});
