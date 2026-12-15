import { html } from 'lit';
import { expect } from 'storybook/test';
import type { GrantCodesLoading } from './loading.component.js';
import './loading.js';

const meta = {
  title: 'Components/Loading',
  component: 'grantcodes-loading',
};

export default meta;

/** Without text, the status is called "Loading". */
export const Loading = {
  render: () => html`<grantcodes-loading></grantcodes-loading>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // testing-library only reads role attributes; the status role comes from ElementInternals.
    const status = canvasElement.querySelector<GrantCodesLoading>('grantcodes-loading')!;
    await expect(status._internals?.role).toBe('status');
    await expect(status._internals?.ariaBusy).toBe('true');
    await expect(status._internals?.ariaLabel).toBe('Loading');
    await expect(status.getBoundingClientRect().height).toBeGreaterThan(0);
  },
};

/** The `hidden` attribute hides it, although the component sets its own display. */
export const HiddenLoading = {
  render: () => html`<grantcodes-loading hidden>Loading activity</grantcodes-loading>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const status = canvasElement.querySelector<GrantCodesLoading>('grantcodes-loading')!;
    await expect(getComputedStyle(status).display).toBe('none');
    status.hidden = false;
    await expect(getComputedStyle(status).display).toBe('block');
  },
};

/** Text inside is visually hidden and announced as the status. */
export const WithText = {
  render: () => html`<grantcodes-loading>Saving your changes</grantcodes-loading>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const status = canvasElement.querySelector<GrantCodesLoading>('grantcodes-loading')!;
    await expect(status._internals?.role).toBe('status');
    await expect(status._internals?.ariaLabel).toBeNull();
    await expect(status).toHaveTextContent('Saving your changes');
    await expect(status).not.toHaveAttribute('role');
  },
};
