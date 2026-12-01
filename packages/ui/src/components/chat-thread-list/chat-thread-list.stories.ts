import { html } from 'lit';
import './chat-thread-list.js';

const meta = {
  title: 'Components/Chat/Thread List',
  component: 'grantcodes-chat-thread-list',
};

export default meta;

export const Default = {
  render: () => html`
    <grantcodes-chat-thread-list
      style="inline-size: 16rem;"
      selected="b"
      .threads=${[
        { id: 'a', title: 'Release plan', updatedAt: '2026-05-02T09:30:00Z' },
        {
          id: 'b',
          title: 'Why is the build slow? Looking at the cache and the test shards',
          updatedAt: '2026-05-01T16:10:00Z',
        },
        { id: 'c', title: '', updatedAt: '2026-04-28T11:00:00Z' },
      ]}
    ></grantcodes-chat-thread-list>
  `,
};

export const Empty = {
  render: () => html`<grantcodes-chat-thread-list></grantcodes-chat-thread-list>`,
};
