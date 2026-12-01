import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './chat-tool.js';
import type { GrantCodesChatTool } from './chat-tool.component.js';

describe('ChatTool Component', () => {
  let element: GrantCodesChatTool;

  afterEach(() => cleanup(element));

  it('renders nothing without a tool', async () => {
    element = await fixture('grantcodes-chat-tool');
    assert.equal(element.shadowRoot?.querySelector('.tool'), null);
  });

  it('shows the label and state, with no disclosure when there is nothing to expand', async () => {
    element = await fixture('grantcodes-chat-tool', {
      tool: {
        type: 'tool',
        toolCallId: 'c',
        toolName: 'web_search',
        label: 'Searching',
        state: 'running',
      },
    });
    const root = element.shadowRoot;
    assert.equal(root?.querySelector('.label')?.textContent, 'Searching');
    assert.equal(root?.querySelector('.dot')?.getAttribute('aria-label'), 'Running');
    assert.equal(root?.querySelector('details'), null);
  });

  it('expands input, output and error text', async () => {
    element = await fixture('grantcodes-chat-tool', {
      tool: {
        type: 'tool',
        toolCallId: 'c',
        toolName: 'fetch',
        state: 'error',
        input: { url: 'https://example.com' },
        output: 'partial',
        errorText: 'Timed out',
      },
    });
    const root = element.shadowRoot;
    assert.equal(root?.querySelector('.label')?.textContent, 'fetch');
    assert.equal(root?.querySelector('.dot')?.getAttribute('aria-label'), 'Failed');
    const blocks = [...(root?.querySelectorAll('details pre') ?? [])].map((pre) => pre.textContent);
    assert.deepEqual(blocks, ['{\n  "url": "https://example.com"\n}', 'partial', 'Timed out']);
  });
});
