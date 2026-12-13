import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import '../button/button.js';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesPricing } from './pricing.component.js';
import './pricing.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-pricing');

type StoryArgs = Partial<GrantCodesPricing>;

const meta = {
  title: 'Blocks/Pricing',
  component: 'grantcodes-pricing',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-pricing align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <h2>Simple, transparent pricing</h2>
      <p>No hidden fees. Cancel any time.</p>
      <ul>
        <li>
          <h3>Starter</h3>
          <p><strong>$0</strong> / month</p>
          <p>For individuals and small projects.</p>
          <ul>
            <li>5 projects</li>
            <li>Community support</li>
            <li>Basic analytics</li>
            <li data-excluded>Custom domain</li>
            <li data-excluded>Priority support</li>
          </ul>
          <grantcodes-button block variant="outline"><a href="#starter">Get started</a></grantcodes-button>
        </li>
        <li data-highlighted>
          <h3>Pro</h3>
          <p><strong>$19</strong> / month</p>
          <p>For growing teams that need more.</p>
          <ul>
            <li>Unlimited projects</li>
            <li>Priority support</li>
            <li>Advanced analytics</li>
            <li>Custom domain</li>
            <li data-excluded>SLA guarantee</li>
          </ul>
          <grantcodes-button block><a href="#pro">Start trial</a></grantcodes-button>
        </li>
        <li>
          <h3>Enterprise</h3>
          <p><strong>$99</strong> / month</p>
          <p>For organisations with advanced needs.</p>
          <ul>
            <li>Unlimited projects</li>
            <li>Dedicated support</li>
            <li>Advanced analytics</li>
            <li>Custom domain</li>
            <li>SLA guarantee</li>
          </ul>
          <grantcodes-button block variant="outline"><a href="#enterprise">Contact sales</a></grantcodes-button>
        </li>
      </ul>
    </grantcodes-pricing>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

/** Excluded features show a dash and are announced as "Not included". */
export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('grantcodes-pricing > ul > li')).toHaveLength(3));
    const excluded = canvasElement.querySelector('[data-excluded]')!;
    await expect(getComputedStyle(excluded, '::before').content).toContain('Not included');
  },
};

export const NoHeading = {
  render: () => html`<grantcodes-pricing><ul>
        <li>
          <h3>Starter</h3>
          <p><strong>$0</strong> / month</p>
          <p>For individuals and small projects.</p>
          <ul>
            <li>5 projects</li>
            <li>Community support</li>
            <li>Basic analytics</li>
            <li data-excluded>Custom domain</li>
            <li data-excluded>Priority support</li>
          </ul>
          <grantcodes-button block variant="outline"><a href="#starter">Get started</a></grantcodes-button>
        </li>
        <li data-highlighted>
          <h3>Pro</h3>
          <p><strong>$19</strong> / month</p>
          <p>For growing teams that need more.</p>
          <ul>
            <li>Unlimited projects</li>
            <li>Priority support</li>
            <li>Advanced analytics</li>
            <li>Custom domain</li>
            <li data-excluded>SLA guarantee</li>
          </ul>
          <grantcodes-button block><a href="#pro">Start trial</a></grantcodes-button>
        </li></ul></grantcodes-pricing>`,
};

export const TwoTiers = {
  render: () => html`<grantcodes-pricing align="center"><h2>Plans</h2><ul>
        <li data-highlighted>
          <h3>Pro</h3>
          <p><strong>$19</strong> / month</p>
          <p>For growing teams that need more.</p>
          <ul>
            <li>Unlimited projects</li>
            <li>Priority support</li>
            <li>Advanced analytics</li>
            <li>Custom domain</li>
            <li data-excluded>SLA guarantee</li>
          </ul>
          <grantcodes-button block><a href="#pro">Start trial</a></grantcodes-button>
        </li>
        <li>
          <h3>Enterprise</h3>
          <p><strong>$99</strong> / month</p>
          <p>For organisations with advanced needs.</p>
          <ul>
            <li>Unlimited projects</li>
            <li>Dedicated support</li>
            <li>Advanced analytics</li>
            <li>Custom domain</li>
            <li>SLA guarantee</li>
          </ul>
          <grantcodes-button block variant="outline"><a href="#enterprise">Contact sales</a></grantcodes-button>
        </li></ul></grantcodes-pricing>`,
};
