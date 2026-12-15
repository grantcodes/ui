import { html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, userEvent, waitFor } from 'storybook/test';
import { X } from '../../icons.js';
import './notice.js';
import '../button/button.js';

const meta = {
  title: 'Components/Notice',
  component: 'grantcodes-notice',
};

export default meta;

const notice = (variant: string, heading: string, text: string) => html`
  <grantcodes-notice variant=${variant}>
    <h2>${heading}</h2>
    <p>${text}</p>
  </grantcodes-notice>
`;

/** Information that does not need immediate action. */
export const InfoNotice = {
  render: () => notice('info', 'Information', 'This is an informational notice with helpful details.'),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector('grantcodes-notice')!;
    await expect(getComputedStyle(host, '::before').maskImage).toContain('data:image/svg+xml');
    await expect(Number.parseFloat(getComputedStyle(host, '::before').width)).toBeGreaterThan(0);
    const heading = canvasElement.querySelector('h2')!.getBoundingClientRect();
    await expect(heading.left).toBeGreaterThan(host.getBoundingClientRect().left + 20);
  },
};

export const SuccessNotice = { render: () => notice('success', 'Success', 'Your changes have been saved.') };

export const WarningNotice = { render: () => notice('warning', 'Warning', 'Your session will expire in 5 minutes.') };

export const DangerNotice = { render: () => notice('danger', 'Error', 'Something went wrong. Please try again.') };

/** A `slot="dismiss"` button removes the notice and fires `dismiss`. */
export const Dismissible = {
  render: () => html`
    <grantcodes-notice variant="info">
      <h2>Tip</h2>
      <p>You can close this notice.</p>
      <grantcodes-button slot="dismiss" variant="ghost" color="inherit" size="sm"><button type="button"><grantcodes-icon role="img" aria-label="Dismiss notice">${unsafeSVG(X)}</grantcodes-icon></button></grantcodes-button>
    </grantcodes-notice>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector('grantcodes-notice')!;
    let dismissed = false;
    host.addEventListener('dismiss', () => {
      dismissed = true;
    });
    await userEvent.click(canvasElement.querySelector('[slot="dismiss"] button')!);
    await expect(dismissed).toBe(true);
    await waitFor(() => expect(host.isConnected).toBe(false));
  },
};

/** Just text, no heading. */
export const NoHeading = {
  render: () => html`<grantcodes-notice variant="warning"><p>Only the message.</p></grantcodes-notice>`,
};

export const AllVariants = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${notice('info', 'Information', 'Informational message.')}
      ${notice('success', 'Success', 'Success message.')}
      ${notice('warning', 'Warning', 'Warning message.')}
      ${notice('danger', 'Error', 'Error message.')}
    </div>
  `,
};
