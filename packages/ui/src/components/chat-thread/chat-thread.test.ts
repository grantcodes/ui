import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import type { ChatMessage } from '../../chat/types.js';
import { cleanup, click, fixture } from '../../test-utils/index.js';
import './chat-thread.js';
import type { GrantCodesChatMessage } from '../chat-message/chat-message.component.js';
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

  it('shows the empty text without messages', async () => {
    element = await fixture('grantcodes-chat-thread', { empty: 'Ask away' });
    const empty = element.querySelector<HTMLElement>('.empty');
    assert.equal(empty?.textContent, 'Ask away');
    assert.equal(empty?.hidden, false);
    assert.equal(element.querySelector<HTMLElement>('.retry')?.hidden, true);
    assert.equal(element.querySelector<HTMLElement>('.latest')?.hidden, true);
  });

  it('scrolls the conversation in a scroll fade', async () => {
    element = await fixture('grantcodes-chat-thread', { messages: [user] });
    const scroller = element.querySelector(':scope > .thread');
    assert.equal(scroller?.localName, 'grantcodes-scroll-fade');
    assert.equal(scroller?.getAttribute('role'), 'region');
    assert.equal(scroller?.getAttribute('aria-label'), 'Conversation');
    assert.ok(scroller?.querySelector(':scope > .items > grantcodes-chat-message'));
  });

  it('renders each message with the assistant name', async () => {
    element = await fixture('grantcodes-chat-thread', {
      messages: [user],
      assistant: 'Helper',
    });
    const message = element.querySelector<GrantCodesChatMessage>('grantcodes-chat-message');
    assert.equal(message?.assistant, 'Helper');
    assert.equal(element.querySelector<HTMLElement>('.empty')?.hidden, true);
  });

  it('offers Retry after an error and reports it', async () => {
    element = await fixture('grantcodes-chat-thread', { messages: [user], state: 'error' });
    let retries = 0;
    element.addEventListener('chat-retry', () => retries++);
    click(element.querySelector('.retry') as HTMLElement);
    assert.equal(retries, 1);
  });

  it('keeps message and Retry nodes in place across message updates', async () => {
    element = await fixture('grantcodes-chat-thread', { messages: [user], state: 'error' });
    const thread = element.querySelector('.thread');
    const message = element.querySelector('grantcodes-chat-message');
    const retry = element.querySelector('.retry');
    const removed: Node[] = [];
    const observer = new MutationObserver((records) => {
      for (const record of records) removed.push(...record.removedNodes);
    });
    observer.observe(element, { childList: true, subtree: true });

    element.messages = [{ ...user, parts: [{ type: 'text', id: 't', text: 'Hi there' }] }];
    await new Promise((resolve) => setTimeout(resolve, 0));
    element.messages = [...element.messages, { ...user, id: 'u2' }];
    await new Promise((resolve) => setTimeout(resolve, 0));
    removed.push(...observer.takeRecords().flatMap((record) => [...record.removedNodes]));
    observer.disconnect();

    assert.ok(!removed.some((node) => node.nodeName === 'GRANTCODES-CHAT-MESSAGE'));
    assert.equal(element.querySelector('.thread'), thread);
    assert.equal(thread?.getAttribute('axis'), 'y');
    assert.equal(element.querySelector('grantcodes-chat-message'), message);
    assert.equal(element.querySelector('.retry'), retry);
  });

  it('shows Jump to latest only after scrolling up, and a new user message returns to the bottom', async () => {
    element = await fixture('grantcodes-chat-thread', { messages: [user] });
    const scroller = element.querySelector('.thread') as HTMLElement;
    Object.defineProperties(scroller, {
      scrollHeight: { value: 1000 },
      clientHeight: { value: 100 },
      scrollTop: { value: 900, writable: true },
    });
    scroller.dispatchEvent(new Event('scroll'));
    scroller.scrollTop = 500;
    scroller.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => setTimeout(resolve, 0));
    const latest = element.querySelector<HTMLElement>('.latest');
    assert.equal(latest?.hidden, false);
    assert.equal(latest?.querySelector('button > grantcodes-icon[role="img"]')?.getAttribute('aria-label'), 'Jump to latest');

    element.messages = [...element.messages, { ...user, id: 'u2' }];
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(latest?.hidden, true);
  });
});
