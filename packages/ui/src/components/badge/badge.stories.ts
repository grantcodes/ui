import { html } from 'lit';
import { expect } from 'storybook/test';
import './badge.js';

const VARIANTS = ['neutral', 'primary', 'success', 'warning', 'danger', 'info'];

const box = (element: Element) => element.getBoundingClientRect();

const meta = {
  title: 'Components/Badge',
  component: 'grantcodes-badge',
  args: { variant: 'neutral', size: 'md' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    variant: { control: 'select', options: VARIANTS },
  },
  render: (args: { variant: string; size: string }) =>
    html`<grantcodes-badge variant=${args.variant} size=${args.size}>Badge</grantcodes-badge>`,
};

export default meta;

export const Badge = {};

export const Primary = { args: { variant: 'primary' } };

export const Success = { args: { variant: 'success' } };

export const Warning = { args: { variant: 'warning' } };

/**
 * `size="sm"` is one step down the type scale for dense lists and inline summaries; a single
 * character stays square.
 */
export const Sizes = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(2, max-content); gap: 0.5rem 1rem; align-items: center">
      ${VARIANTS.map(
        (variant) => html`
          <grantcodes-badge variant=${variant}>${variant}</grantcodes-badge>
          <grantcodes-badge variant=${variant} size="sm">${variant}</grantcodes-badge>
        `,
      )}
      <grantcodes-badge>4</grantcodes-badge>
      <grantcodes-badge size="sm">4</grantcodes-badge>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [md, sm] = [...canvasElement.querySelectorAll('grantcodes-badge')].slice(-2);
    await expect(Number.parseFloat(getComputedStyle(sm).fontSize)).toBeLessThan(
      Number.parseFloat(getComputedStyle(md).fontSize),
    );
    await expect(box(sm).height).toBeLessThan(box(md).height);
    await expect(box(sm).width).toBeCloseTo(box(sm).height, 0);
  },
};

/**
 * Single-character counts render as equal 2em squares, so a right-aligned column lines up;
 * longer counts grow wider.
 */
export const CountColumn = {
  render: () => html`
    <ul style="display: grid; gap: 0.5rem; inline-size: 16rem; margin: 0; padding: 0; list-style: none">
      ${['1', '8', '3', '12', '147'].map(
        (count, index) => html`
          <li style="display: flex; align-items: center; justify-content: space-between">
            Channel ${index + 1}
            <grantcodes-badge variant="primary">${count}</grantcodes-badge>
          </li>
        `,
      )}
    </ul>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const badges = [...canvasElement.querySelectorAll('grantcodes-badge')];
    const [one, eight, three, twelve, many] = badges.map(box);
    const twoEm = 2 * Number.parseFloat(getComputedStyle(badges[0]).fontSize);
    await expect(one.height).toBeCloseTo(twoEm, 0);
    await expect(one.width).toBeCloseTo(one.height, 0);
    await expect(eight.width).toBe(one.width);
    await expect(three.width).toBe(one.width);
    await expect(twelve.width).toBeGreaterThanOrEqual(one.width);
    await expect(many.width).toBeGreaterThan(twelve.width);
  },
};
