import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesFeatureList } from './feature-list.component.js';
import './feature-list.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-feature-list');

const meta = {
  title: 'Blocks/FeatureList',
  component: 'grantcodes-feature-list',
  args,
  argTypes,
  // Arrays as properties: the helpers' default render would set the JSON string as the property.
  render: (props: Partial<GrantCodesFeatureList>) => html`
    <grantcodes-feature-list
    heading=${props.heading ?? nothing}
    subtitle=${props.subtitle ?? nothing}
    columns=${props.columns ?? nothing}
    variant=${props.variant ?? nothing}
      ?center=${props.center}
      .items=${props.items ?? []}
    ></grantcodes-feature-list>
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
    title: 'Fast by default',
    description: 'Zero-runtime CSS with design tokens baked in at build time.',
    icon: '⚡',
  },
  {
    title: 'Accessible',
    description: 'WAI-ARIA compliant components with keyboard navigation support.',
    icon: '♿',
  },
  {
    title: 'Themeable',
    description: 'Switch between themes without touching component code.',
    icon: '🎨',
  },
  {
    title: 'Framework-agnostic',
    description: 'Standard web components that work anywhere.',
    icon: '🔌',
  },
  {
    title: 'Tree-shakeable',
    description: 'Import only the components you use.',
    icon: '🌲',
  },
  {
    title: 'Well documented',
    description: 'Storybook stories and JSDoc for every component.',
    icon: '📚',
  },
]);

/**
 * Default 3-column feature grid with heading and subtitle.
 */
export const Default = {
  args: {
    heading: 'Everything you need',
    subtitle: 'Built for developers who care about quality.',
    items: sampleItems,
    columns: 3,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const block = canvasElement.querySelector('grantcodes-feature-list')!;
    await waitFor(() => expect(block.querySelectorAll('li.feature-list__item').length).toBeGreaterThan(0));
  },
};

/**
 * Two-column layout — useful for simpler feature sets.
 */
export const TwoColumn = {
  args: {
    heading: 'Key features',
    items: ([
      {
        title: 'Design tokens',
        description: 'Consistent spacing, colour, and typography across your entire UI.',
        icon: '🎯',
      },
      {
        title: 'Lit-powered',
        description: 'Lightweight reactive web components built with Lit.',
        icon: '🔥',
      },
    ]),
    columns: 2,
  },
};

/**
 * Features with links on each item.
 */
export const WithLinks = {
  args: {
    heading: 'Explore components',
    items: ([
      {
        title: 'Button',
        description: 'Primary, secondary, ghost variants.',
        href: '/button',
      },
      {
        title: 'Card',
        description: 'Flexible content containers.',
        href: '/card',
      },
      {
        title: 'Dialog',
        description: 'Accessible modal dialogs.',
        href: '/dialog',
      },
    ]),
    columns: 3,
  },
};
