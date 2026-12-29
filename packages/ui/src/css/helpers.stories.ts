import { html } from 'lit';
import { expect } from 'storybook/test';

const meta = {
  title: 'Styles/Helpers',
};

export default meta;

/**
 * `.screen-reader-text` hides text visually but keeps it in the accessibility tree. It shows again
 * while focused, so a skip link appears for keyboard users.
 */
export const ScreenReaderText = {
  render: () => html`
    <a class="screen-reader-text" href="#main">Skip to content</a>
    <button type="button"><span aria-hidden="true">×</span><span class="screen-reader-text">Close dialog</span></button>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = canvasElement.querySelector('button')!;
    const hidden = button.querySelector('.screen-reader-text')!;
    await expect(button).toHaveAccessibleName('Close dialog');
    await expect(hidden.getBoundingClientRect().width).toBeLessThanOrEqual(1);

    const skip = canvasElement.querySelector('a')!;
    await expect(skip.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    skip.focus();
    await expect(skip.getBoundingClientRect().width).toBeGreaterThan(1);
  },
};
