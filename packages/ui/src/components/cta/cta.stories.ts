import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect } from 'storybook/test';
import type { GrantCodesCta } from './cta.component.js';
import './cta.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-cta');

type StoryArgs = Partial<GrantCodesCta>;

const ACTIONS = [
  { label: 'Read the setup guide', href: '/docs' },
  { label: 'Browse components', href: '/components' },
];

const meta = {
  title: 'Blocks/CTA',
  component: 'grantcodes-cta',
  args: {
    ...args,
    heading: 'Start building with Grantcodes',
    text: 'Install the components, pick a theme and ship your first page today.',
    actions: ACTIONS,
  },
  argTypes: { ...argTypes, text: { control: 'text', description: 'Body copy (the `text` property)' } },
  render: (props: StoryArgs) => html`
    <grantcodes-cta
      heading=${props.heading ?? nothing}
      ?center=${props.center}
      variant=${props.variant ?? nothing}
      .actions=${props.actions ?? []}
      .text=${props.text ?? ''}
    ></grantcodes-cta>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const links = canvasElement.querySelectorAll('grantcodes-cta a');
    await expect([...links].map((link) => link.getAttribute('href'))).toEqual(['/docs', '/components']);
    await expect(canvasElement.querySelector('h2')).toHaveTextContent('Start building with Grantcodes');
  },
};

/** Centred: for a single short statement with one action. */
export const Centered = {
  args: {
    heading: 'Say hello',
    text: '',
    actions: [{ label: 'Send me an email', href: 'mailto:hello@example.com' }],
    center: true,
  },
};

/** Brand: the one bold band on a page, usually the closing call to action. */
export const Brand = { args: { variant: 'brand' } };

/** Written as plain HTML, as a server or Astro page would send it: JSON in the attribute, copy as text. */
export const FromHtml = {
  render: () => html`
    <grantcodes-cta
      heading="Ready to start?"
      actions='[{"label":"Sign up","href":"/signup"}]'
      >Try it free for 30 days.</grantcodes-cta
    >
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(canvasElement.querySelector('.lead')).toHaveTextContent('Try it free for 30 days.');
    await expect(canvasElement.querySelector('grantcodes-cta a')).toHaveAttribute('href', '/signup');
  },
};
