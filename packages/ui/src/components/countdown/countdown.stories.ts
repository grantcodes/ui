import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesCountdown } from './countdown.component.js';
import './countdown.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-countdown');

type StoryArgs = Partial<GrantCodesCountdown>;

const meta = {
  title: 'Components/Countdown',
  component: 'grantcodes-countdown',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-countdown
      target=${props.target || nothing}
      .labels=${props.labels ?? {}}
      ended=${props.ended || nothing}
      ?seconds=${props.seconds}
    ></grantcodes-countdown>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

/** Days, hours and minutes to a future date. */
export const Default = {
  args: {
    target: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
};

/** With `seconds` it adds a unit and ticks every second. */
export const WithSeconds = {
  args: {
    target: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    seconds: true,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const countdown = canvasElement.querySelector('grantcodes-countdown')!;
    await waitFor(() => expect(countdown.querySelectorAll('.value')).toHaveLength(4));
    const seconds = () => countdown.querySelectorAll('.value')[3]?.textContent;
    const first = seconds();
    await waitFor(() => expect(seconds()).not.toBe(first), { timeout: 2500 });
    await expect(countdown.querySelector('[role="timer"]')).toHaveAccessibleName('Countdown');
  },
};

/** Labels for another language; missing ones stay English. */
export const SpanishLabels = {
  args: {
    target: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    labels: { days: 'días', hours: 'horas', minutes: 'minutos', seconds: 'segundos' },
    ended: '¡El evento ha comenzado!',
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('.label')).toHaveTextContent('días'));
  },
};

export const NarrowContent = {
  args: {
    target: '2050-01-01T00:00:00Z',
    seconds: true,
    labels: {
      days: 'long translated days label',
      hours: 'long translated hours label',
      minutes: 'long translated minutes label',
      seconds: 'long translated seconds label',
    },
  },
};

/** Once the target has passed it shows `ended`. */
export const PastEvent = {
  args: {
    target: '2020-01-01T00:00:00Z',
    ended: 'This event has already happened!',
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('.ended')).toHaveTextContent('This event has already happened!'));
  },
};
