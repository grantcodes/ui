import { html } from 'lit';
import { expect, userEvent } from 'storybook/test';
import './chat-composer.js';

const meta = {
  title: 'Components/Chat/Composer',
  component: 'grantcodes-chat-composer',
};

export default meta;

export const Default = {
  render: () => html`<grantcodes-chat-composer placeholder="Message…"></grantcodes-chat-composer>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const composer = canvasElement.querySelector('grantcodes-chat-composer') as HTMLElement;
    const sent: string[] = [];
    composer.addEventListener('chat-submit', (event) =>
      sent.push((event as CustomEvent<{ content: string }>).detail.content),
    );
    const textarea = composer.shadowRoot?.querySelector('textarea') as HTMLTextAreaElement;
    await userEvent.click(textarea);
    await userEvent.keyboard('First line{Shift>}{Enter}{/Shift}second line');
    await expect(textarea.value).toBe('First line\nsecond line');
    await userEvent.keyboard('{Enter}');
    await expect(sent).toEqual(['First line\nsecond line']);
    await expect(textarea.value).toBe('');
  },
};

export const Busy = {
  render: () => html`<grantcodes-chat-composer busy></grantcodes-chat-composer>`,
};
