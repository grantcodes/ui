import { html, type TemplateResult } from 'lit';
import { ref } from 'lit/directives/ref.js';
import { expect, userEvent, waitFor } from 'storybook/test';
import { ChatController } from '../../chat/controller.js';
import type { ChatEvent, ChatMessage, ChatPart, ChatState } from '../../chat/types.js';
import '../chat-composer/chat-composer.js';
import type { PartRenderer } from '../chat-message/chat-message.component.js';
import './chat-thread.js';

const meta = {
  title: 'Components/Chat/Thread',
  component: 'grantcodes-chat-thread',
};

export default meta;

const user = (id: string, text: string): ChatMessage => ({
  id,
  role: 'user',
  parts: [{ type: 'text', id: `${id}:text`, text }],
  status: { type: 'complete' },
});

const reply = (
  id: string,
  parts: ChatPart[],
  status: ChatMessage['status'] = { type: 'complete' },
): ChatMessage => ({ id, role: 'assistant', parts, status });

const text = (value: string, streaming = false): ChatPart => ({
  type: 'text',
  id: 'text',
  text: value,
  streaming,
});

const LONG_MARKDOWN = `Here is a summary of the **three** options.

| Option | Cost | Effort |
| ------ | ---- | ------ |
| Rewrite | High | Weeks |
| Patch | Low | Hours |
| Wait | None | None |

The patch is a one-line change:

\`\`\`ts
export const retries = [1000, 3000];
\`\`\`

> Patching now keeps the release on schedule.

1. Apply the patch.
2. Run the tests.
3. Ship it.

See the [release notes](https://example.com) for details.`;

const frame = (content: TemplateResult, inlineSize = '40rem') => html`
  <div
    style="display: grid; grid-template-rows: minmax(0, 1fr) auto; block-size: 30rem; inline-size: min(100%, ${inlineSize}); border: 1px solid var(--g-color-border-default); border-radius: var(--g-border-radius-md); overflow: hidden; background: var(--g-color-background-default);"
  >
    ${content}
  </div>
`;

const thread = (
  messages: ChatMessage[],
  state: ChatState = 'ready',
  renderPart?: PartRenderer,
) => html`
  <grantcodes-chat-thread .renderPart=${renderPart} .messages=${messages} state=${state} empty="Ask a question to start."></grantcodes-chat-thread>
`;

const conversation = [
  user('u1', 'Which option should we take?'),
  reply('a1', [text(LONG_MARKDOWN)]),
];

export const Empty = {
  render: () =>
    frame(html`${thread([], 'idle')}<grantcodes-chat-composer></grantcodes-chat-composer>`),
};

export const Waiting = {
  render: () =>
    frame(
      html`${thread([user('u1', 'Hello'), reply('a1', [], { type: 'running' })], 'submitted')}<grantcodes-chat-composer busy></grantcodes-chat-composer>`,
    ),
};

export const StreamingMarkdown = {
  render: () =>
    frame(
      html`${thread(
        [
          user('u1', 'Summarise the options'),
          reply(
            'a1',
            [text('Here are the **three options**:\n\n1. Rewrite\n2. Patch the `ret', true)],
            {
              type: 'running',
            },
          ),
        ],
        'streaming',
      )}<grantcodes-chat-composer busy></grantcodes-chat-composer>`,
    ),
};

export const Stopped = {
  render: () =>
    frame(
      thread(
        [
          user('u1', 'Write a long story'),
          reply('a1', [text('Once upon a time')], { type: 'incomplete', reason: 'cancelled' }),
        ],
        'stopped',
      ),
    ),
};

export const ErrorWithRetry = {
  render: () =>
    frame(
      thread(
        [
          user('u1', 'Hello'),
          reply('a1', [], {
            type: 'incomplete',
            reason: 'error',
            error: 'The connection dropped before the reply finished. Retry to send it again.',
          }),
        ],
        'error',
      ),
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element = canvasElement.querySelector('grantcodes-chat-thread') as HTMLElement;
    let retries = 0;
    element.addEventListener('chat-retry', () => retries++);
    const retry = await waitFor(() => {
      const button = element.querySelector<HTMLButtonElement>('.retry button');
      expect(button).toBeVisible();
      return button as HTMLButtonElement;
    });
    await userEvent.click(retry);
    await expect(retries).toBe(1);
  },
};

/** An opened tool chip and reasoning stay open while the reply updates. */
const keepsActivityOpen = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const element = canvasElement.querySelector('grantcodes-chat-thread')!;
  const chip = await waitFor(() => {
    const details = element.querySelector<HTMLDetailsElement>('grantcodes-chat-tool details');
    expect(details).toBeTruthy();
    return details as HTMLDetailsElement;
  });
  const reasoning = element.querySelector<HTMLDetailsElement>('grantcodes-chat-reasoning details')!;
  await userEvent.click(chip.querySelector('summary')!);
  await userEvent.click(reasoning.querySelector('summary')!);
  await expect(chip.open).toBe(true);
  // A streamed update to the same reply keeps both open.
  const [first, second] = element.messages;
  const parts = second!.parts.map((part) => (part.type === 'reasoning' && part.id === 'r2' ? { ...part, text: `${part.text} Retrying now.` } : part));
  element.messages = [first!, { ...second!, parts }];
  await waitFor(() => expect(element.querySelector('grantcodes-chat-reasoning')).toHaveTextContent('Retrying now.'));
  await expect(chip.open).toBe(true);
  await expect(reasoning.open).toBe(true);
  await expect(element.querySelector('grantcodes-chat-tool details')).toBe(chip);
};

export const ActivityGroup = {
  render: () =>
    frame(
      thread(
        [
          user('u1', 'Is the site up?'),
          reply(
            'a1',
            [
              {
                type: 'reasoning',
                id: 'r1',
                text: 'I should check the status page, then fetch the homepage.',
              },
              {
                type: 'tool',
                toolCallId: 'c1',
                toolName: 'fetch',
                label: 'Checking the status page',
                state: 'complete',
                input: { url: 'https://status.example.com' },
                output: { status: 'operational' },
              },
              {
                type: 'tool',
                toolCallId: 'c2',
                toolName: 'fetch',
                label: 'Fetching the homepage',
                state: 'error',
                errorText: 'Timed out after 10 s',
              },
              {
                type: 'reasoning',
                id: 'r2',
                text: 'The homepage timed out; try once more.',
                streaming: true,
              },
              {
                type: 'tool',
                toolCallId: 'c3',
                toolName: 'fetch',
                label: 'Retrying the homepage',
                state: 'running',
              },
            ],
            { type: 'running' },
          ),
        ],
        'streaming',
      ),
    ),
  play: keepsActivityOpen,
};

export const LongMarkdown = {
  render: () => frame(thread(conversation)),
};

export const CustomDataPart = {
  render: () =>
    frame(
      thread(
        [
          user('u1', 'Plan the release'),
          reply('a1', [
            text('I drafted two tasks:'),
            { type: 'data', name: 'tasks', data: ['Write the changelog', 'Tag the release'] },
          ]),
        ],
        'ready',
        (part) => {
          if (part.type !== 'data' || part.name !== 'tasks') return undefined;
          const list = document.createElement('ul');
          list.className = 'tasks';
          for (const task of part.data as string[]) list.append(Object.assign(document.createElement('li'), { textContent: `☐ ${task}` }));
          return list;
        },
      ),
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('grantcodes-chat-message .tasks li')).toHaveLength(2));
  },
};

export const Narrow = {
  render: () =>
    frame(
      html`${thread(conversation)}<grantcodes-chat-composer></grantcodes-chat-composer>`,
      '20rem',
    ),
};

export const LightColourScheme = {
  globals: { colorScheme: 'light' },
  render: () =>
    frame(html`${thread(conversation)}<grantcodes-chat-composer></grantcodes-chat-composer>`),
};

export const DarkColourScheme = {
  globals: { colorScheme: 'dark' },
  render: () =>
    frame(html`${thread(conversation)}<grantcodes-chat-composer></grantcodes-chat-composer>`),
};

/** A fake transport that streams a canned reply word by word. */
async function* fakeReply(signal: AbortSignal): AsyncGenerator<ChatEvent> {
  const words = LONG_MARKDOWN.split(/(?<= )/);
  yield { type: 'reasoning-delta', id: 'r', delta: 'Comparing the options.' };
  yield { type: 'reasoning-end', id: 'r' };
  for (const delta of words) {
    if (signal.aborted) return;
    await new Promise((resolve) => setTimeout(resolve, 30));
    yield { type: 'text-delta', id: 't', delta };
  }
  yield { type: 'finish' };
}

export const Conversation = {
  render: () => {
    const controller = new ChatController({ send: (_request, signal) => fakeReply(signal) });
    const wire = (wrapper?: Element) => {
      const threadElement = wrapper?.querySelector('grantcodes-chat-thread');
      const composer = wrapper?.querySelector('grantcodes-chat-composer');
      if (!threadElement || !composer) return;
      controller.addEventListener('change', () => {
        threadElement.messages = controller.messages;
        threadElement.state = controller.state;
        composer.busy = controller.busy;
      });
      composer.addEventListener('chat-submit', (event) =>
        controller.send((event as CustomEvent<{ content: string }>).detail.content),
      );
      composer.addEventListener('chat-stop', () => controller.stop());
      threadElement.addEventListener('chat-retry', () => controller.retry());
    };
    return html`<div ${ref(wire)}>
      ${frame(html`
        <grantcodes-chat-thread empty="Send a message to watch a streamed reply."></grantcodes-chat-thread>
        <grantcodes-chat-composer></grantcodes-chat-composer>
      `)}
    </div>`;
  },
};
