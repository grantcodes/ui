import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesPricing } from './pricing.component.js';
import './pricing.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-pricing');

const meta = {
  title: 'Blocks/Pricing',
  component: 'grantcodes-pricing',
  args,
  argTypes,
  // Arrays as properties: the helpers' default render would set the JSON string as the property.
  render: (props: Partial<GrantCodesPricing>) => html`
    <grantcodes-pricing
    heading=${props.heading ?? nothing}
    subtitle=${props.subtitle ?? nothing}
    variant=${props.variant ?? nothing}
      ?center=${props.center}
      .tiers=${props.tiers ?? []}
    ></grantcodes-pricing>
  `,
  parameters: {
    actions: {
      handles: events,
    },
    layout: 'fullscreen',
  },
};

export default meta;

const tiers = ([
  {
    name: 'Starter',
    price: '$0',
    period: 'month',
    description: 'Perfect for side projects and open source.',
    features: [
      { text: '5 projects', included: true },
      { text: 'Community support', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Custom domain', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: { label: 'Get started free', href: '/signup' },
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'month',
    description: 'Everything you need for a growing team.',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Priority support', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Custom domain', included: true },
      { text: 'SLA guarantee', included: false },
    ],
    cta: { label: 'Start free trial', href: '/signup?plan=pro' },
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'month',
    description: 'Dedicated support and compliance features.',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Dedicated support', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Custom domain', included: true },
      { text: 'SLA guarantee', included: true },
    ],
    cta: { label: 'Contact sales', href: '/contact' },
    highlighted: false,
  },
]);

/**
 * Three-tier pricing with one highlighted plan.
 */
export const Default = {
  args: {
    heading: 'Simple, transparent pricing',
    subtitle: 'No hidden fees. Cancel any time.',
    tiers,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const block = canvasElement.querySelector('grantcodes-pricing')!;
    await waitFor(() => expect(block.querySelectorAll('li.pricing__tier').length).toBeGreaterThan(0));
  },
};

/**
 * Pricing without the section heading.
 */
export const NoHeading = {
  args: {
    tiers,
  },
};

/**
 * Two-tier pricing — free vs paid.
 */
export const TwoTiers = {
  args: {
    heading: 'Choose a plan',
    tiers: ([
      {
        name: 'Free',
        price: '$0',
        description: 'Get started at no cost.',
        features: [
          { text: '3 projects', included: true },
          { text: 'Community support', included: true },
          { text: 'Custom domain', included: false },
        ],
        cta: { label: 'Sign up free', href: '/signup' },
        highlighted: false,
      },
      {
        name: 'Paid',
        price: '$9',
        period: 'month',
        description: 'Unlock the full platform.',
        features: [
          { text: 'Unlimited projects', included: true },
          { text: 'Email support', included: true },
          { text: 'Custom domain', included: true },
        ],
        cta: { label: 'Upgrade', href: '/upgrade' },
        highlighted: true,
      },
    ]),
  },
};
