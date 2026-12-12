import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesStats } from './stats.component.js';
import './stats.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-stats');

const meta = {
  title: 'Blocks/Stats',
  component: 'grantcodes-stats',
  args,
  argTypes,
  // Arrays as properties: the helpers' default render would set the JSON string as the property.
  render: (props: Partial<GrantCodesStats>) => html`
    <grantcodes-stats
    heading=${props.heading ?? nothing}
    columns=${props.columns ?? nothing}
    variant=${props.variant ?? nothing}
      ?center=${props.center}
      .items=${props.items ?? []}
    ></grantcodes-stats>
  `,
  parameters: {
    actions: {
      handles: events,
    },
    layout: 'fullscreen',
  },
};

export default meta;

/**
 * Default stats block with 4 metrics.
 */
export const Default = {
  args: {
    heading: 'By the numbers',
    items: ([
      { value: '10k+', label: 'Developers', context: 'using our components' },
      { value: '99.9%', label: 'Uptime', context: 'in the last 12 months' },
      { value: '42ms', label: 'Avg load time' },
      { value: '24/7', label: 'Support' },
    ]),
    columns: 4,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const block = canvasElement.querySelector('grantcodes-stats')!;
    await waitFor(() => expect(block.querySelectorAll('li.stats__item').length).toBeGreaterThan(0));
  },
};

/**
 * Three stats — useful when you have fewer key metrics.
 */
export const ThreeStats = {
  args: {
    items: ([
      { value: '500+', label: 'Components' },
      { value: '15', label: 'Themes' },
      { value: '0', label: 'Dependencies' },
    ]),
    columns: 3,
  },
};

/**
 * Stats without a heading — embed directly into a page section.
 */
export const NoHeading = {
  args: {
    items: ([
      { value: '$0', label: 'Cost to start' },
      { value: 'MIT', label: 'License' },
      { value: '100%', label: 'Open source' },
      { value: '∞', label: 'Customisable' },
    ]),
    columns: 4,
  },
};
