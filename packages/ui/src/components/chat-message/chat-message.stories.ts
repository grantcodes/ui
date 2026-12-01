import { html } from 'lit';
import './chat-message.js';

const meta = {
  title: 'Components/Chat/Message',
  component: 'grantcodes-chat-message',
};

export default meta;

export const UserAndAssistant = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--g-spacing-sm);">
      <grantcodes-chat-message
        .message=${{
          id: 'u',
          role: 'user',
          parts: [{ type: 'text', id: 't', text: 'What changed?' }],
          status: { type: 'complete' },
        }}
      ></grantcodes-chat-message>
      <grantcodes-chat-message
        assistant-name="Helper"
        .message=${{
          id: 'a',
          role: 'assistant',
          parts: [
            {
              type: 'tool',
              toolCallId: 'c',
              toolName: 'git_log',
              label: 'Reading the log',
              state: 'complete',
            },
            { type: 'text', id: 't', text: 'Two commits: a **fix** and a `chore`.' },
            { type: 'source', url: 'https://example.com/commits', title: 'Commit history' },
          ],
          status: { type: 'complete' },
        }}
      ></grantcodes-chat-message>
    </div>
  `,
};
