import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './cta.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-cta');

const meta = {
  title: 'Blocks/CTA',
  component: 'grantcodes-cta',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
    layout: 'fullscreen',
  },
};

export default meta;

/**
 * Start-aligned CTA with primary and secondary actions.
 */
export const Default = {
  args: {
    title: 'Start building with Grantcodes',
    text: 'Install the components, pick a theme and ship your first page today.',
    primaryAction: JSON.stringify({ label: 'Read the setup guide', href: '/docs' }),
    secondaryAction: JSON.stringify({ label: 'Browse components', href: '/components' }),
  },
};

/**
 * Centred — for a single short statement with one action.
 */
export const Centered = {
  args: {
    title: 'Say hello',
    primaryAction: JSON.stringify({ label: 'Send me an email', href: 'mailto:hello@example.com' }),
    align: 'center',
  },
};

/**
 * Brand variant — the one bold band on a page, usually the closing call to action.
 */
export const Brand = {
  args: {
    title: 'Start building with Grantcodes',
    text: 'Install the components, pick a theme and ship your first page today.',
    primaryAction: JSON.stringify({ label: 'Read the setup guide', href: '/docs' }),
    secondaryAction: JSON.stringify({ label: 'Browse components', href: '/components' }),
    variant: 'brand',
  },
};
