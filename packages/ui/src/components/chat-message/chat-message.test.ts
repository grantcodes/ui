import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { ChatMessage } from '../../chat/types.js';
import { cleanup, fixture } from '../../test-utils/index.js';
import './chat-message.js';
import type { GrantCodesChatMessage } from './chat-message.component.js';

const assistant = (parts: ChatMessage['parts'], status: ChatMessage['status']): ChatMessage => ({
  id: 'a',
  role: 'assistant',
  parts,
  status,
});

describe('ChatMessage Component', () => {
  let element: GrantCodesChatMessage;

  afterEach(() => cleanup(element));

  it('renders a user message as plain text', async () => {
    element = await fixture('grantcodes-chat-message', {
      message: {
        id: 'u',
        role: 'user',
        parts: [{ type: 'text', id: 't', text: '**hi**' }],
        status: { type: 'complete' },
      },
    });
    const article = element.querySelector('article');
    assert.equal(element.dataset.role, 'user');
    assert.equal(article?.getAttribute('aria-label'), 'You');
    assert.match(article?.textContent ?? '', /\*\*hi\*\*/);
    assert.equal(element.querySelector('grantcodes-chat-markdown'), null);
  });

  it('shows typing dots under a generic name until the first part arrives', async () => {
    element = await fixture('grantcodes-chat-message', {
      message: assistant([], { type: 'running' }),
    });
    const typing = element.querySelector('.typing');
    assert.equal(typing?.getAttribute('aria-label'), 'Assistant is replying');
    assert.equal(element.querySelector('article')?.getAttribute('aria-busy'), 'true');
  });

  it('groups reasoning and tool calls into one activity block', async () => {
    element = await fixture('grantcodes-chat-message', {
      message: assistant(
        [
          { type: 'reasoning', id: 'r1', text: 'First', streaming: false },
          { type: 'tool', toolCallId: 'a', toolName: 'search', state: 'complete' },
          { type: 'reasoning', id: 'r2', text: 'Second', streaming: true },
          { type: 'tool', toolCallId: 'b', toolName: 'read', state: 'running' },
          { type: 'text', id: 't', text: 'Answer' },
        ],
        { type: 'running' },
      ),
    });
    const root = element;
    assert.equal(root?.querySelectorAll('.activity').length, 1);
    const reasoning = root?.querySelectorAll('grantcodes-chat-reasoning');
    assert.equal(reasoning?.length, 1);
    const block = reasoning?.[0] as HTMLElement & { text: string; streaming: boolean };
    assert.equal(block.text, 'First\n\nSecond');
    assert.equal(block.streaming, true);
    assert.equal(root?.querySelectorAll('.tools grantcodes-chat-tool').length, 2);
    assert.equal(root?.querySelectorAll('article > grantcodes-chat-markdown').length, 1);
  });

  it('renders custom data parts through renderPart', async () => {
    element = await fixture('grantcodes-chat-message', {
      message: assistant([{ type: 'data', name: 'card', data: { title: 'Plan' } }], {
        type: 'complete',
      }),
      renderPart: (part: ChatMessage['parts'][number]) =>
        part.type === 'data'
          ? Object.assign(document.createElement('p'), { className: 'custom', textContent: (part.data as { title: string }).title })
          : undefined,
    });
    assert.equal(element.querySelector('.custom')?.textContent, 'Plan');
  });

  it('notes a stopped or failed reply', async () => {
    element = await fixture('grantcodes-chat-message', {
      message: assistant([{ type: 'text', id: 't', text: 'Par' }], {
        type: 'incomplete',
        reason: 'cancelled',
      }),
    });
    assert.equal(element.querySelector('.state')?.textContent, 'Stopped');

    element.message = assistant([], { type: 'incomplete', reason: 'error', error: 'Boom' });
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(element.querySelector('.state')?.textContent, 'Boom');
  });
});
