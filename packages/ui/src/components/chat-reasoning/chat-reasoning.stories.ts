import { html } from 'lit';
import './chat-reasoning.js';

const meta = {
  title: 'Components/Chat/Reasoning',
  component: 'grantcodes-chat-reasoning',
};

export default meta;

export const Thinking = {
  render: () => html`
    <grantcodes-chat-reasoning streaming .text=${'Comparing the two options…'}></grantcodes-chat-reasoning>
  `,
};

export const Finished = {
  render: () => html`
    <grantcodes-chat-reasoning
      .text=${'The patch is smaller and keeps the release on schedule, so recommend it.'}
    ></grantcodes-chat-reasoning>
  `,
};
