import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';
import type { ChatPart } from '../chat/types.js';
import type { GrantCodesChatThread } from '../components/chat-thread/chat-thread.component.js';
import type { GrantCodesChatThreadList } from '../components/chat-thread-list/chat-thread-list.component.js';
import { cleanup } from '../test-utils/index.js';

// `@grantcodes/ui/autoload` defines a tag after the page's own scripts may have set its properties.
describe('properties set before the tag is defined', () => {
  it('keeps a prop and a public field over the class defaults', async () => {
    const list = document.createElement('grantcodes-chat-thread-list') as GrantCodesChatThreadList;
    const thread = document.createElement('grantcodes-chat-thread') as GrantCodesChatThread;
    document.body.append(list, thread);

    const threads = [{ id: 'a', title: 'Hello', updatedAt: '2026-01-01T10:00:00Z' }];
    const renderPart = (part: ChatPart) =>
      part.type === 'data'
        ? Object.assign(document.createElement('p'), { className: 'custom', textContent: 'Plan' })
        : undefined;
    list.threads = threads;
    thread.renderPart = renderPart;
    thread.messages = [
      {
        id: 'm',
        role: 'assistant',
        parts: [{ type: 'data', name: 'card', data: {} }],
        status: { type: 'complete' },
      },
    ];

    await import('../components/chat-thread-list/chat-thread-list.js');
    await import('../components/chat-thread/chat-thread.js');
    await new Promise((resolve) => setTimeout(resolve, 0));

    assert.equal(list.threads, threads);
    assert.equal(list.querySelector('.title')?.textContent, 'Hello');
    assert.equal(thread.renderPart, renderPart);
    assert.equal(thread.querySelector('.custom')?.textContent, 'Plan');

    cleanup(list);
    cleanup(thread);
  });
});
