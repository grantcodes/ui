import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, click, fixture } from '../../test-utils/index.js';
import './chat-composer.js';
import type { GrantCodesChatComposer } from './chat-composer.component.js';

describe('ChatComposer Component', () => {
  let element: GrantCodesChatComposer;
  let sent: string[];

  afterEach(() => cleanup(element));

  async function setup(props: Record<string, unknown> = {}) {
    element = await fixture('grantcodes-chat-composer', props);
    sent = [];
    element.addEventListener('chat-submit', (event) =>
      sent.push((event as CustomEvent<{ content: string }>).detail.content),
    );
    return element.shadowRoot?.querySelector('textarea') as HTMLTextAreaElement;
  }

  const press = (target: HTMLElement, init: KeyboardEventInit) => {
    const event = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    return event;
  };

  it('labels the field with its placeholder', async () => {
    const textarea = await setup({ placeholder: 'Ask anything…' });
    assert.equal(textarea.placeholder, 'Ask anything…');
    assert.equal(element.shadowRoot?.querySelector('label')?.textContent, 'Ask anything…');
    assert.ok(textarea.classList.contains('focus-ring'));
  });

  it('sends on Enter and clears the field', async () => {
    const textarea = await setup();
    textarea.value = 'Hello';
    const event = press(textarea, { key: 'Enter' });
    assert.ok(event.defaultPrevented);
    assert.deepEqual(sent, ['Hello']);
    assert.equal(textarea.value, '');
  });

  it('keeps Shift+Enter and IME composition for the field', async () => {
    const textarea = await setup();
    textarea.value = 'Line';
    assert.equal(press(textarea, { key: 'Enter', shiftKey: true }).defaultPrevented, false);
    assert.equal(press(textarea, { key: 'Enter', isComposing: true }).defaultPrevented, false);
    assert.deepEqual(sent, []);
  });

  it('does not send blank text', async () => {
    const textarea = await setup();
    textarea.value = '   ';
    press(textarea, { key: 'Enter' });
    assert.deepEqual(sent, []);
  });

  it('shows Stop while busy and does not send', async () => {
    const textarea = await setup({ busy: true });
    let stops = 0;
    element.addEventListener('chat-stop', () => stops++);
    textarea.value = 'Hello';
    press(textarea, { key: 'Enter' });
    assert.deepEqual(sent, []);
    const buttons = element.shadowRoot?.querySelectorAll('grantcodes-button');
    assert.equal(buttons?.length, 2);
    click(buttons?.[1] as HTMLElement);
    assert.equal(stops, 1);
  });
});
