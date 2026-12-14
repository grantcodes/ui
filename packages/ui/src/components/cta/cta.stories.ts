import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import '../button/button.js';
import '../button-group/button-group.js';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesCta } from './cta.component.js';
import './cta.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-cta');

type StoryArgs = Partial<GrantCodesCta>;

const meta = {
  title: 'Blocks/CTA',
  component: 'grantcodes-cta',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-cta align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <h2>Start building with Grantcodes</h2>
      <p>Install the components, pick a theme and ship your first page today.</p>
      <grantcodes-button-group variant="spaced">
        <grantcodes-button><a href="/docs">Read the setup guide</a></grantcodes-button>
        <grantcodes-button variant="ghost" color="inherit"><a href="/components">Browse components</a></grantcodes-button>
      </grantcodes-button-group>
    </grantcodes-cta>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

/** A heading, a paragraph and a group of buttons, all written as HTML. */
export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const cta = canvasElement.querySelector('grantcodes-cta')!;
    await expect(cta.querySelector('h2')).toHaveTextContent('Start building with Grantcodes');
    await expect(cta.querySelectorAll('a')).toHaveLength(2);
  },
};

export const Centered = {
  args: { align: 'center' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const cta = canvasElement.querySelector<HTMLElement>('grantcodes-cta')!;
    await expect(getComputedStyle(cta).alignItems).toBe('center');
  },
};

/** On the brand surface primary buttons invert and ghost buttons follow the text colour. */
export const Brand = { args: { variant: 'brand' } };

/** Any markup works: here a single button and two paragraphs. */
export const FromHtml = {
  render: () => html`
    <grantcodes-cta variant="raised">
      <h2>Questions?</h2>
      <p>We answer within a day.</p>
      <p>Or read the FAQ first.</p>
      <grantcodes-button><a href="mailto:hello@example.com">Email us</a></grantcodes-button>
    </grantcodes-cta>
  `,
};
