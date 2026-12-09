import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import { expect } from 'storybook/test';
import type { GrantCodesDialog } from './dialog.component.js';

const { events, args, argTypes, template } = getStorybookHelpers('grantcodes-dialog');

import './dialog.js';
import '../button/button.js';
import '../button-group/button-group.js';
import '../form-field/form-field.js';

const meta = {
  title: 'Components/Dialog',
  component: 'grantcodes-dialog',
  args: {
    ...args,
    content: html`<p>This is the content of the dialog</p>`,
    open: true,
    dismissible: true,
  },
  argTypes,
  decorators: [(story: any) => html`<div style="min-height: 300px">${story()}</div>`],
  render: (args: any) =>
    template(
      args,
      html`
				<h2 slot="header" style="font: var(--g-typography-h5-font); margin: 0;">Dialog Header</h2>
				${args.content}
				<grantcodes-button-group slot="footer">
					<grantcodes-button>Cancel</grantcodes-button>
					<grantcodes-button>OK</grantcodes-button>
				</grantcodes-button-group>
			`,
    ),
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

export const Dialog = {};

/**
 * Body content only: an empty header or footer slot renders no bar at all.
 */
export const ContentOnly = {
  args: {
    content: html`<p>No header or footer content, so neither bar is drawn.</p>`,
  },
  render: (args: (typeof meta)['args']) => html`
    <grantcodes-dialog open aria-label="Dialog details">${args.content}</grantcodes-dialog>
  `,
};

export const LongContent = {
  args: {
    content: html`${Array.from(
      { length: 30 },
      (_, index) => html`<p>Long dialog content paragraph ${index + 1}.</p>`,
    )}`,
  },
};

/**
 * A form taller than the viewport scrolls inside the content area only. Form fields add
 * absolutely positioned, visually hidden labels, which the content contains.
 */
export const TallForm = {
  args: {
    content: html`<form style="display: flex; flex-direction: column; gap: var(--g-spacing-md)">
      ${Array.from(
        { length: 12 },
        (_, index) => html`<grantcodes-form-field label="Field ${index + 1}">
          <input id="tall-form-field-${index + 1}" type="text" />
        </grantcodes-form-field>`,
      )}
    </form>`,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector<GrantCodesDialog>('grantcodes-dialog')!;
    await host.updateComplete;
    const dialog = host.shadowRoot!.querySelector('dialog')!;
    const content = host.shadowRoot!.querySelector('.dialog__content')!;
    await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
    await expect(dialog.scrollHeight).toBe(dialog.clientHeight);
  },
};
