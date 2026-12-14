import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesStats } from './stats.component.js';
import './stats.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-stats');

type StoryArgs = Partial<GrantCodesStats>;

const meta = {
  title: 'Blocks/Stats',
  component: 'grantcodes-stats',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-stats columns=${props.columns ?? nothing} align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <h2>By the numbers</h2>
      <dl>
        <div><dt>Projects shipped</dt><dd>240+</dd><dd>Since 2019</dd></div>
        <div><dt>Uptime</dt><dd>99.9%</dd><dd>Last 12 months</dd></div>
        <div><dt>Countries</dt><dd>32</dd></div>
        <div><dt>Team members</dt><dd>18</dd><dd>Across 6 time zones</dd></div>
      </dl>
    </grantcodes-stats>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

/** Each stat is a label, its value (shown large, above the label) and optional context. */
export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('dt')).toHaveLength(4));
    const group = canvasElement.querySelector('dl > div')!;
    const value = group.querySelector('dd')!.getBoundingClientRect();
    const label = group.querySelector('dt')!.getBoundingClientRect();
    await expect(value.top).toBeLessThan(label.top);
  },
};

export const ThreeStats = { args: { columns: 3, align: 'center' } };

export const NoHeading = {
  render: () => html`<grantcodes-stats variant="raised"><dl><div><dt>Projects shipped</dt><dd>240+</dd><dd>Since 2019</dd></div>
        <div><dt>Uptime</dt><dd>99.9%</dd><dd>Last 12 months</dd></div>
        <div><dt>Countries</dt><dd>32</dd></div></dl></grantcodes-stats>`,
};
