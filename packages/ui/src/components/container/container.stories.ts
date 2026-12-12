import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import type { GrantCodesContainer } from './container.component.js';
import './container.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-container');

const meta = {
  title: 'Components/Container',
  component: 'grantcodes-container',
  args,
  argTypes,
  render: ({ width, nopad }: Partial<GrantCodesContainer>) => html`
    <grantcodes-container width=${width || nothing} ?nopad=${nopad}>
      <div style="background-color: var(--g-color-background-subtle)">This content is inside the container.</div>
    </grantcodes-container>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

export const Container = {};

export const Wide = { args: { width: 'wide' } };

export const Full = { args: { width: 'full' } };

export const Viewport = { args: { width: 'viewport' } };

export const Prose = { args: { width: 'prose' } };
