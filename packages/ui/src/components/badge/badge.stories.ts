import { html } from 'lit';
import { expect } from 'storybook/test';
import './badge.js';

const meta = {
  title: 'Components/Badge',
  component: 'grantcodes-badge',
  args: {
    variant: 'neutral',
    size: 'md',
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error', 'info', 'neutral'],
    },
  },
  render: (args: any) => html`
		<grantcodes-badge variant=${args.variant} size=${args.size} style=${args.style}>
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
 * `size="sm"` is one step down the type scale for dense lists and inline
 * summaries; a single character stays square.
 */
export const Sizes = {
  render: () => html`
		<div style="display: grid; grid-template-columns: repeat(2, max-content); gap: 0.5rem 1rem; align-items: center">
			${['primary', 'success', 'warning', 'error', 'info', 'neutral'].map(
        (variant) => html`
					<grantcodes-badge variant=${variant}>${variant}</grantcodes-badge>
					<grantcodes-badge variant=${variant} size="sm">${variant}</grantcodes-badge>
				`,
      )}
			<grantcodes-badge>4</grantcodes-badge>
			<grantcodes-badge size="sm">4</grantcodes-badge>
		</div>
	`,
  play: async ({ canvasElement }: any) => {
    const badges = [...canvasElement.querySelectorAll('grantcodes-badge')];
    await Promise.all(badges.map((badge: any) => badge.updateComplete));
    const [md, sm] = badges.slice(-2).map((badge: any) => badge.shadowRoot.querySelector('.badge'));
    const mdBox = md.getBoundingClientRect();
    const smBox = sm.getBoundingClientRect();

    await expect(badges[0]).toHaveAttribute('size', 'md');
    await expect(Number.parseFloat(getComputedStyle(sm).fontSize)).toBeLessThan(
      Number.parseFloat(getComputedStyle(md).fontSize),
    );
    await expect(smBox.height).toBeLessThan(mdBox.height);
    await expect(smBox.width).toBe(smBox.height);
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
