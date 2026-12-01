import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import './chat-markdown.js';

const meta = {
  title: 'Components/Chat/Markdown',
  component: 'grantcodes-chat-markdown',
};

export default meta;

export const Streaming = {
  render: () => html`
    <grantcodes-chat-markdown
      streaming
      .text=${'A finished paragraph.\n\nAn unfinished **bold phrase and `code'}
    ></grantcodes-chat-markdown>
  `,
};

export const Sanitised = {
  render: () => html`
    <grantcodes-chat-markdown
      .text=${'<script>alert(1)</script><img src=x onerror=alert(1)> <b onclick="x">bold</b>\n\n[unsafe](javascript:alert(1)) and [safe](https://example.com)\n\n| A | B |\n| - | - |\n| 1 | 2 |'}
    ></grantcodes-chat-markdown>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const root = canvasElement.querySelector('grantcodes-chat-markdown')?.shadowRoot;
    await waitFor(() => expect(root?.querySelector('table')).toBeTruthy());
    const markup = root?.innerHTML ?? '';
    await expect(markup).not.toMatch(/<script|onerror|onclick|<img|href="javascript/);
    await expect(root?.querySelector('a[href="https://example.com"]')).toBeTruthy();
  },
};
