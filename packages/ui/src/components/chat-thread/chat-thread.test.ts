import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import type { ChatMessage } from '../../chat/types.js';
import { cleanup, click, fixture } from '../../test-utils/index.js';
import './chat-thread.js';
import type { GrantCodesChatThread } from './chat-thread.component.js';

const user: ChatMessage = {
  id: 'u',
  role: 'user',
  parts: [{ type: 'text', id: 't', text: 'Hi' }],
  status: { type: 'complete' },
};

describe('ChatThread Component', () => {
  let element: GrantCodesChatThread;

  afterEach(() => cleanup(element));

  it('shows the empty slot without messages', async () => {
    element = await fixture('grantcodes-chat-thread');
    assert.ok(element.shadowRoot?.querySelector('.empty slot[name="empty"]'));
    assert.equal(element.shadowRoot?.querySelector('.retry'), null);
    assert.equal(element.shadowRoot?.querySelector('.latest'), null);
  });

  it('renders each message with the assistant name', async () => {
    element = await fixture('grantcodes-chat-thread', {
      messages: [user],
      assistantName: 'Helper',
    });
    const message = element.shadowRoot?.querySelector('grantcodes-chat-message');
    assert.equal(message?.getAttribute('assistant-name'), 'Helper');
  });

  it('offers Retry after an error and reports it', async () => {
    element = await fixture('grantcodes-chat-thread', { messages: [user], state: 'error' });
    let retries = 0;
    element.addEventListener('chat-retry', () => retries++);
    click(element.shadowRoot?.querySelector('.retry') as HTMLElement);
    assert.equal(retries, 1);
  });

  it('shows Jump to latest only after scrolling up, and a new user message returns to the bottom', async () => {
    element = await fixture('grantcodes-chat-thread', { messages: [user] });
    const scroller = element.shadowRoot?.querySelector('.thread') as HTMLElement;
    Object.defineProperties(scroller, {
      scrollHeight: { value: 1000 },
      clientHeight: { value: 100 },
      scrollTop: { value: 900, writable: true },
    });
    scroller.dispatchEvent(new Event('scroll'));
    scroller.scrollTop = 500;
    scroller.dispatchEvent(new Event('scroll'));
    await element.updateComplete;
    const latest = element.shadowRoot?.querySelector('.latest');
    assert.ok(latest);
    assert.equal(latest.querySelector('.sr-only')?.textContent, 'Jump to latest');

    element.messages = [...element.messages, { ...user, id: 'u2' }];
    await element.updateComplete;
    assert.equal(element.shadowRoot?.querySelector('.latest'), null);
  });
});
