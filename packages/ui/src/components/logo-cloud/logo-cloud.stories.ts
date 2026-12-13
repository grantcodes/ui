import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesLogoCloud } from './logo-cloud.component.js';
import './logo-cloud.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-logo-cloud');

type StoryArgs = Partial<GrantCodesLogoCloud>;

const LOGOS = ["Acme","Globex","Initech","Umbrella","Hooli"];
const logo = (name: string) => html`<img src="https://placehold.co/120x40?text=${name}" alt=${name} width="120" height="40" />`;

const meta = {
  title: 'Blocks/LogoCloud',
  component: 'grantcodes-logo-cloud',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-logo-cloud align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <p>Trusted by teams at</p>
      <ul>
        ${LOGOS.map((name) => html`<li><a href="https://example.com">${logo(name)}</a></li>`)}
      </ul>
    </grantcodes-logo-cloud>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

/** Linked logos stay greyscale until hovered. */
export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('grantcodes-logo-cloud img')).toHaveLength(5));
  },
};

export const NoTitle = {
  render: () => html`<grantcodes-logo-cloud align="center"><ul>${LOGOS.map((name) => html`<li>${logo(name)}</li>`)}</ul></grantcodes-logo-cloud>`,
};

/** Unlinked logos show in full colour. */
export const Unlinked = {
  render: () => html`
    <grantcodes-logo-cloud>
      <p>Built with</p>
      <ul>${LOGOS.map((name) => html`<li>${logo(name)}</li>`)}</ul>
    </grantcodes-logo-cloud>
  `,
};
