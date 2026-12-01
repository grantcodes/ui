import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './chat-thread-list.js';
import type { GrantCodesChatThreadList } from './chat-thread-list.component.js';

const threads = [
  { id: 'a b', title: 'First', updatedAt: '2026-01-02T10:00:00Z' },
  { id: 'c', title: '', updatedAt: '2026-01-01T10:00:00Z' },
];

describe('ChatThreadList Component', () => {
  let element: GrantCodesChatThreadList;

  afterEach(() => cleanup(element));

  it('says when there are no conversations', async () => {
    element = await fixture('grantcodes-chat-thread-list');
    assert.equal(element.shadowRoot?.querySelector('p')?.textContent, 'No conversations yet.');
  });

  it('links each thread and marks the selected one', async () => {
    element = await fixture('grantcodes-chat-thread-list', { threads, selected: 'c' });
    const links = [...(element.shadowRoot?.querySelectorAll('a') ?? [])];
    assert.deepEqual(
      links.map((link) => link.getAttribute('href')),
      ['?thread=a%20b', '?thread=c'],
    );
    assert.equal(links[0].hasAttribute('aria-current'), false);
    assert.equal(links[1].getAttribute('aria-current'), 'page');
    assert.equal(links[1].querySelector('.title')?.textContent, 'Untitled');
    assert.equal(links[0].querySelector('time')?.getAttribute('datetime'), threads[0].updatedAt);
  });

  it('builds links with a custom href', async () => {
    element = await fixture('grantcodes-chat-thread-list', {
      threads,
      href: (id: string) => `/chat/${id}`,
    });
    assert.equal(element.shadowRoot?.querySelector('a')?.getAttribute('href'), '/chat/a b');
  });
});
