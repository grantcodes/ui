import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { expect, waitFor } from 'storybook/test';
import { html, nothing } from 'lit';
import type { GrantCodesTestimonials } from './testimonials.component.js';
import './testimonials.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-testimonials');

const meta = {
  title: 'Blocks/Testimonials',
  component: 'grantcodes-testimonials',
  args,
  argTypes,
  // Arrays as properties: the helpers' default render would set the JSON string as the property.
  render: (props: Partial<GrantCodesTestimonials>) => html`
    <grantcodes-testimonials
    heading=${props.heading ?? nothing}
    layout=${props.layout ?? nothing}
    variant=${props.variant ?? nothing}
      ?center=${props.center}
      .items=${props.items ?? []}
    ></grantcodes-testimonials>
  `,
  parameters: {
    actions: {
      handles: events,
    },
    layout: 'fullscreen',
  },
};

export default meta;

const sampleItems = ([
  {
    quote:
      'This component library saved us weeks of design work. The theming system is incredibly flexible.',
    name: 'Sarah Chen',
    role: 'Lead Engineer',
    company: 'Acme Corp',
    avatar: 'https://i.pravatar.cc/64?img=1',
  },
  {
    quote: 'Accessibility out of the box. Our audits pass first time now.',
    name: 'Marcus Webb',
    role: 'Frontend Developer',
    company: 'Globex',
    avatar: 'https://i.pravatar.cc/64?img=2',
  },
  {
    quote: 'The design tokens make it trivial to match our brand guidelines.',
    name: 'Priya Sharma',
    role: 'Design Systems Lead',
    company: 'Initech',
    avatar: 'https://i.pravatar.cc/64?img=3',
  },
]);

/**
 * Default card layout testimonials.
 */
export const Cards = {
  args: {
    heading: 'What people are saying',
    items: sampleItems,
    layout: 'cards',
  },
};

/**
 * List layout — stacked testimonials with more visual prominence.
 */
export const List = {
  args: {
    heading: 'Customer stories',
    items: sampleItems,
    layout: 'list',
  },
  play: async ({ canvasElement }: any) => {
    const list = await waitFor(() => {
      const element = canvasElement.querySelector('grantcodes-testimonials .testimonials__grid--list');
      expect(element).toBeTruthy();
      return element;
    });
    // Auto inline margins in the container's flex column used to shrink the list to 0px.
    await expect(list.getBoundingClientRect().width).toBeGreaterThan(300);
  },
};

/**
 * Testimonials without a section heading.
 */
export const NoHeading = {
  args: {
    items: sampleItems,
    layout: 'cards',
  },
};
