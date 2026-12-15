import { html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, waitFor } from 'storybook/test';
import { Share2 } from '../../icons.js';
import type { GrantCodesTooltip } from './tooltip.component.js';
import '../button/button.js';
import './tooltip.js';

const meta = {
  title: 'Components/Tooltip',
  component: 'grantcodes-tooltip',
};

export default meta;

/** Shown on focus and hover, below the trigger, and linked as its description. */
export const Tooltip = {
  render: () => html`
    <grantcodes-tooltip>
      <button type="button">This has a tooltip</button>
      <span slot="tooltip">Some extra detail</span>
    </grantcodes-tooltip>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const tooltip = canvasElement.querySelector<GrantCodesTooltip>('grantcodes-tooltip')!;
    const trigger = tooltip.querySelector('button')!;
    const tip = tooltip.tip!;
    await expect(tip).toHaveAttribute('role', 'tooltip');
    await expect(trigger).toHaveAccessibleDescription('Some extra detail');
    await expect(getComputedStyle(tip).display).toBe('none');

    trigger.focus();
    await waitFor(() => expect(getComputedStyle(tip).display).toBe('block'));
    // The tooltip sits clear of its trigger instead of covering it.
    await expect(tip.getBoundingClientRect().top).toBeGreaterThan(trigger.getBoundingClientRect().bottom);

    tooltip.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await waitFor(() => expect(getComputedStyle(tip).display).toBe('none'));
    trigger.blur();
  },
};

/** `kind="label"` names an icon-only grantcodes-button. */
export const Label = {
  render: () => html`
    <grantcodes-tooltip kind="label">
      <grantcodes-button variant="ghost" color="neutral"><button type="button">${unsafeSVG(Share2)}</button></grantcodes-button>
      <span slot="tooltip">Share</span>
    </grantcodes-tooltip>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = canvasElement.querySelector<HTMLElement>('grantcodes-button > button')!;
    await waitFor(() => expect(button).toHaveAccessibleName('Share'));
    await expect(button.offsetWidth).toBe(button.offsetHeight);
  },
};

/** A grantcodes-button described by the tooltip. */
export const ButtonDescription = {
  render: () => html`
    <grantcodes-tooltip>
      <grantcodes-button><button type="button">Export</button></grantcodes-button>
      <span slot="tooltip">Downloads a CSV file</span>
    </grantcodes-tooltip>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = canvasElement.querySelector('grantcodes-button > button')!;
    await waitFor(() => expect(button).toHaveAccessibleDescription('Downloads a CSV file'));
  },
};
