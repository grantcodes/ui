import { html } from 'lit';
import { expect } from 'storybook/test';
import './badge.js';

const meta = {
  title: 'Components/Badge',
  component: 'grantcodes-badge',
  args: {
    variant: 'neutral',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error', 'info', 'neutral'],
    },
  },
  render: (args: any) => html`
		<grantcodes-badge variant=${args.variant} style=${args.style}>
			Badge
		</grantcodes-badge>
	`,
  play: async ({ canvasElement, args }: any) => {
    const badge = canvasElement.querySelector('grantcodes-badge');
    const inner = badge.shadowRoot.querySelector('.badge');

    await expect(inner).toHaveClass(`badge--${args.variant}`);
    await expect(badge).toHaveTextContent('Badge');
  },
};

export default meta;

/**
 * Default badge with neutral variant
 */
export const Badge = {};

export const Primary = {
  args: {
    variant: 'primary',
  },
};

export const Success = {
  args: {
    variant: 'success',
  },
};

export const Warning = {
  args: {
    variant: 'warning',
  },
};

/**
 * Single-character counts render as equal squares, so a right-aligned column
 * lines up; longer counts grow wider.
 */
export const CountColumn = {
  args: {
    variant: 'primary',
  },
  render: (args: any) => html`
		<ul style="display: grid; gap: 0.5rem; inline-size: 16rem; margin: 0; padding: 0; list-style: none">
			${['1', '8', '3', '12', '147'].map(
        (count, index) => html`
					<li style="display: flex; align-items: center; justify-content: space-between">
						Channel ${index + 1}
						<grantcodes-badge variant=${args.variant}>${count}</grantcodes-badge>
					</li>
				`,
      )}
		</ul>
	`,
  play: async ({ canvasElement }: any) => {
    const badges = [...canvasElement.querySelectorAll('grantcodes-badge')];
    const [one, eight, three, twelve, many] = badges.map((badge: any) =>
      badge.shadowRoot.querySelector('.badge').getBoundingClientRect(),
    );
    const content = badges[0].shadowRoot.querySelector('.badge__content');

    // Trimmed to cap height, so the text centres optically.
    await expect(content.getBoundingClientRect().height).toBeLessThan(
      Number.parseFloat(getComputedStyle(content).fontSize),
    );

    await expect(eight.width).toBe(one.width);
    await expect(three.width).toBe(one.width);
    await expect(one.height).toBe(one.width);
    await expect(twelve.width).toBeGreaterThanOrEqual(one.width);
    await expect(many.width).toBeGreaterThan(twelve.width);
  },
};
