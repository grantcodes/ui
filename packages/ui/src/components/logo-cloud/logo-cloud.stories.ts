import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { expect, waitFor } from 'storybook/test';
import { html, nothing } from 'lit';
import type { GrantCodesLogoCloud } from './logo-cloud.component.js';
import './logo-cloud.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-logo-cloud');

const meta = {
  title: 'Blocks/LogoCloud',
  component: 'grantcodes-logo-cloud',
  args,
  argTypes,
  // Arrays as properties: the helpers' default render would set the JSON string as the property.
  render: (props: Partial<GrantCodesLogoCloud>) => html`
    <grantcodes-logo-cloud
    heading=${props.heading ?? nothing}
    variant=${props.variant ?? nothing}
      ?center=${props.center}
      .logos=${props.logos ?? []}
    ></grantcodes-logo-cloud>
  `,
  parameters: {
    actions: {
      handles: events,
    },
    layout: 'fullscreen',
  },
};

export default meta;

const sampleLogos = ([
  {
    name: 'Acme Corp',
    src: 'https://placehold.co/120x40?text=Acme',
    alt: 'Acme Corp logo',
  },
  {
    name: 'Globex',
    src: 'https://placehold.co/120x40?text=Globex',
    alt: 'Globex logo',
  },
  {
    name: 'Initech',
    src: 'https://placehold.co/120x40?text=Initech',
    alt: 'Initech logo',
  },
  {
    name: 'Umbrella',
    src: 'https://placehold.co/120x40?text=Umbrella',
    alt: 'Umbrella Corp logo',
  },
  {
    name: 'Hooli',
    src: 'https://placehold.co/120x40?text=Hooli',
    alt: 'Hooli logo',
  },
]);

/**
 * Logo cloud with a label and linked logos.
 */
export const Default = {
  args: {
    heading: 'Trusted by teams at',
    logos: ([
      {
        name: 'Acme Corp',
        src: 'https://placehold.co/120x40?text=Acme',
        alt: 'Acme Corp logo',
        href: 'https://example.com',
      },
      {
        name: 'Globex',
        src: 'https://placehold.co/120x40?text=Globex',
        alt: 'Globex logo',
        href: 'https://example.com',
      },
      {
        name: 'Initech',
        src: 'https://placehold.co/120x40?text=Initech',
        alt: 'Initech logo',
        href: 'https://example.com',
      },
      {
        name: 'Umbrella',
        src: 'https://placehold.co/120x40?text=Umbrella',
        alt: 'Umbrella Corp logo',
        href: 'https://example.com',
      },
      {
        name: 'Hooli',
        src: 'https://placehold.co/120x40?text=Hooli',
        alt: 'Hooli logo',
        href: 'https://example.com',
      },
    ]),
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const cloud = canvasElement.querySelector('grantcodes-logo-cloud')!;
    await waitFor(() => expect(cloud.querySelectorAll('img')).toHaveLength(5));
  },
};

/**
 * Logo cloud without a title heading.
 */
export const NoTitle = {
  args: {
    logos: sampleLogos,
  },
};

/**
 * Logo cloud with unlinked logos — read-only brand display.
 */
export const Unlinked = {
  args: {
    heading: 'Built with',
    logos: sampleLogos,
  },
};
