import { html } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesToast } from './toast.component.js';
import './toast.js';

const meta = {
  title: 'Components/Toast',
  component: 'grantcodes-toast',
};

export default meta;

const toast = (variant: string, heading: string, text: string, duration = 0) =>
  html`<grantcodes-toast variant=${variant} heading=${heading} duration=${duration} .text=${text}></grantcodes-toast>`;

/** The visible text is hidden from assistive tech; a live region announces it once it exists. */
export const Toast = {
  render: () => html`<grantcodes-toast-container>${toast('info', 'Information', 'This is an informational toast message.')}</grantcodes-toast-container>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector<GrantCodesToast>('grantcodes-toast')!;
    const region = host.querySelector('[role="status"]')!;
    await expect(region).toHaveTextContent('');
    await waitFor(() => expect(region).toHaveTextContent('Information This is an informational toast message.'));
    await expect(host.querySelector('.content')).toHaveAttribute('aria-hidden', 'true');
  },
};

export const AllVariants = {
  render: () => html`
    <grantcodes-toast-container>
      ${toast('info', 'Info', 'Informational message.')}
      ${toast('success', 'Success', 'Saved.')}
      ${toast('warning', 'Warning', 'Check this.')}
      ${toast('danger', 'Error', 'Something went wrong.')}
    </grantcodes-toast-container>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const danger = canvasElement.querySelector('grantcodes-toast[variant="danger"]')!;
    await expect(danger.querySelector('.announce')).toHaveAttribute('role', 'alert');
  },
};

/** The close button fades the toast out, collapses its row and fires `dismiss`. */
export const Dismiss = {
  render: () => html`<grantcodes-toast-container>${toast('success', 'Saved', 'Your changes are live.')}</grantcodes-toast-container>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector<GrantCodesToast>('grantcodes-toast')!;
    let dismissed = false;
    host.addEventListener('dismiss', () => {
      dismissed = true;
    });
    await userEvent.click(host.querySelector('.close button')!);
    await waitFor(() => expect(host.isConnected).toBe(false));
    await expect(dismissed).toBe(true);
  },
};

/** `duration` dismisses it on its own; 0 keeps it. */
export const AutoDismiss = {
  render: () => html`<grantcodes-toast-container>${toast('info', 'Brief', 'Gone in a moment.', 300)}</grantcodes-toast-container>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector<GrantCodesToast>('grantcodes-toast')!;
    await waitFor(() => expect(host.isConnected).toBe(false), { timeout: 2000 });
  },
};

export const NonDismissible = {
  render: () => html`<grantcodes-toast-container>
    <grantcodes-toast heading="Uploading" duration="0" .dismissible=${false} .text=${'Please wait…'}></grantcodes-toast>
  </grantcodes-toast-container>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(canvasElement.querySelector('grantcodes-toast .close')).toBeNull();
  },
};

/** Each container position. */
export const Positions = {
  render: () => html`
    ${['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'].map(
      (position) => html`<grantcodes-toast-container position=${position}>
        <grantcodes-toast position=${position} heading=${position} duration="0" .text=${'Toast here'}></grantcodes-toast>
      </grantcodes-toast-container>`,
    )}
  `,
};

/** Toasts created from script and added to one container. */
export const Interactive = {
  render: () => html`
    <button
      type="button"
      @click=${() => {
        const container = document.querySelector('grantcodes-toast-container#demo')!;
        const created = document.createElement('grantcodes-toast') as GrantCodesToast;
        created.variant = 'success';
        created.heading = 'Toast created';
        created.text = 'This toast was created from script.';
        created.duration = 3000;
        container.append(created);
      }}
    >
      Show toast
    </button>
    <grantcodes-toast-container id="demo"></grantcodes-toast-container>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await userEvent.click(canvasElement.querySelector('button')!);
    const created = canvasElement.querySelector('grantcodes-toast')!;
    await expect(created.querySelector('.heading')).toHaveTextContent('Toast created');
  },
};
