import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesPagination } from './pagination.component.js';
import './pagination.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-pagination');

type StoryArgs = Partial<GrantCodesPagination>;

const meta = {
  title: 'Components/Pagination',
  component: 'grantcodes-pagination',
  args: {
    ...args,
    previous: '#1',
    next: '#3',
  },
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-pagination previous=${props.previous || nothing} next=${props.next || nothing}></grantcodes-pagination>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

export const Pagination = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const pagination = canvasElement.querySelector<GrantCodesPagination>('grantcodes-pagination')!;
    await waitFor(() => expect(pagination.querySelectorAll('a')).toHaveLength(2));
    await expect(pagination._internals?.role).toBe('navigation');
    await expect(pagination.querySelector('a')).toHaveAttribute('href', '#1');
  },
};

/** The first page has only a next link, which still sits at the end. */
export const FirstPage = {
  args: { previous: '' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const pagination = canvasElement.querySelector<HTMLElement>('grantcodes-pagination')!;
    await waitFor(() => expect(pagination.querySelectorAll('a')).toHaveLength(1));
    const next = pagination.querySelector('grantcodes-button')!;
    await expect(next.getBoundingClientRect().right).toBeCloseTo(pagination.getBoundingClientRect().right, 0);
  },
};
