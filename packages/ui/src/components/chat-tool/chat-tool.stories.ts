import { html } from 'lit';
import './chat-tool.js';

const meta = {
  title: 'Components/Chat/Tool',
  component: 'grantcodes-chat-tool',
};

export default meta;

export const States = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: var(--g-spacing-xs);">
      <grantcodes-chat-tool
        .tool=${{ type: 'tool', toolCallId: 'a', toolName: 'search', label: 'Searching the docs', state: 'running' }}
      ></grantcodes-chat-tool>
      <grantcodes-chat-tool
        .tool=${{
          type: 'tool',
          toolCallId: 'b',
          toolName: 'fetch',
          state: 'complete',
          input: { url: 'https://example.com' },
          output: { status: 200 },
        }}
      ></grantcodes-chat-tool>
      <grantcodes-chat-tool
        .tool=${{ type: 'tool', toolCallId: 'c', toolName: 'deploy', state: 'error', errorText: 'Permission denied' }}
      ></grantcodes-chat-tool>
      <grantcodes-chat-tool
        .tool=${{ type: 'tool', toolCallId: 'd', toolName: 'bash', label: 'rm build/', state: 'approval-requested' }}
      ></grantcodes-chat-tool>
    </div>
  `,
};
