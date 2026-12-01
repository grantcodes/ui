import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './chat-reasoning.js';
import type { GrantCodesChatReasoning } from './chat-reasoning.component.js';

describe('ChatReasoning Component', () => {
  let element: GrantCodesChatReasoning;

  afterEach(() => cleanup(element));

  it('is collapsed and labelled Reasoning once finished', async () => {
    element = await fixture('grantcodes-chat-reasoning', { text: 'Because' });
    const details = element.shadowRoot?.querySelector('details');
    assert.equal(details?.open, false);
    assert.equal(element.shadowRoot?.querySelector('summary')?.textContent, 'Reasoning');
    assert.equal(element.shadowRoot?.querySelector('.shimmer'), null);
  });

  it('shows a shimmering Thinking… while streaming', async () => {
    element = await fixture('grantcodes-chat-reasoning', { text: 'Hmm', streaming: true });
    assert.equal(element.shadowRoot?.querySelector('.shimmer')?.textContent, 'Thinking…');
    const markdown = element.shadowRoot?.querySelector('grantcodes-chat-markdown') as
      | (HTMLElement & { streaming: boolean })
      | null;
    assert.equal(markdown?.streaming, true);
  });
});
