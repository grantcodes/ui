import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import '../button/button.js';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesNewsletter } from './newsletter.component.js';
import './newsletter.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-newsletter');

type StoryArgs = Partial<GrantCodesNewsletter>;

const meta = {
  title: 'Blocks/Newsletter',
  component: 'grantcodes-newsletter',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-newsletter align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <h2>Stay in the loop</h2>
      <p>Get the latest updates, articles and resources delivered to your inbox.</p>
      <form action="#" method="post" @submit=${(event: Event) => event.preventDefault()}>
        <label for="newsletter-email">Email address</label>
        <input id="newsletter-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required />
        <grantcodes-button><button type="submit">Subscribe</button></grantcodes-button>
      </form>
      <small>No spam. Unsubscribe any time.</small>
    </grantcodes-newsletter>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

/** A native form: an empty or invalid email blocks submission. */
export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const input = canvasElement.querySelector('input')!;
    await expect(input).toHaveAccessibleName('Email address');
    await expect(input.checkValidity()).toBe(false);
    const block = canvasElement.querySelector<HTMLElement>('grantcodes-newsletter')!;
    await expect(getComputedStyle(block).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  },
};

export const Minimal = {
  render: () => html`
    <grantcodes-newsletter variant="raised">
      <h2>Subscribe for updates</h2>
      <form action="#" method="post">
        <label for="minimal-email">Email address</label>
        <input id="minimal-email" type="email" name="email" autocomplete="email" required />
        <grantcodes-button><button type="submit">Subscribe</button></grantcodes-button>
      </form>
    </grantcodes-newsletter>
  `,
};

export const CustomLabels = { args: { align: 'center', variant: 'page' } };
