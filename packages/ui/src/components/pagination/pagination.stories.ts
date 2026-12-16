import { html } from 'lit';
import { expect } from 'storybook/test';
import type { GrantCodesPagination } from './pagination.component.js';
import './pagination.js';
import '../button/button.js';

const meta = {
  title: 'Components/Pagination',
  component: 'grantcodes-pagination',
};

export default meta;

export const Pagination = {
  render: () => html`
    <grantcodes-pagination>
      <grantcodes-button slot="previous"><a href="#1" rel="prev">Previous</a></grantcodes-button>
      <grantcodes-button slot="next"><a href="#3" rel="next">Next</a></grantcodes-button>
    </grantcodes-pagination>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // testing-library only reads role attributes; the landmark comes from ElementInternals.
    const pagination = canvasElement.querySelector<GrantCodesPagination>('grantcodes-pagination')!;
    await expect(pagination._internals?.role).toBe('navigation');
    await expect(pagination._internals?.ariaLabel).toBe('Pagination');
  },
};

/** The first page has only a next link, which still sits at the end. */
export const FirstPage = {
  render: () => html`
    <grantcodes-pagination>
      <grantcodes-button slot="next"><a href="#2" rel="next">Next</a></grantcodes-button>
    </grantcodes-pagination>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const pagination = canvasElement.querySelector<HTMLElement>('grantcodes-pagination')!;
    const next = pagination.querySelector('grantcodes-button')!;
    await expect(next.getBoundingClientRect().right).toBeCloseTo(pagination.getBoundingClientRect().right, 0);
  },
};
