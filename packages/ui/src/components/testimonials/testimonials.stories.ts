import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import '../person/person.js';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesTestimonials } from './testimonials.component.js';
import './testimonials.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-testimonials');

type StoryArgs = Partial<GrantCodesTestimonials>;

const QUOTES = [["This component library saved us weeks of design work. The theming system is incredibly flexible.","Sarah Chen","Lead Engineer","Acme Corp",1],["Accessibility out of the box. Our audits pass first time now.","Marcus Webb","Frontend Developer","Globex",2],["The design tokens make it trivial to match our brand guidelines.","Priya Sharma","Design Systems Lead","Initech",3]];
const items = (list: (string | number)[][]) =>
  list.map(
    ([quote, name, job, company, image]) => html`<li>
      <figure>
        <blockquote><p>${quote}</p></blockquote>
        <figcaption>
          <grantcodes-person name=${name} job=${job} company=${company} avatar="https://i.pravatar.cc/64?img=${image}" size="small"></grantcodes-person>
        </figcaption>
      </figure>
    </li>`,
  );

const meta = {
  title: 'Blocks/Testimonials',
  component: 'grantcodes-testimonials',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-testimonials layout=${props.layout ?? nothing} align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <h2>What people are saying</h2>
      <ul>${items(QUOTES)}</ul>
    </grantcodes-testimonials>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

export const Cards = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('grantcodes-testimonials figure')).toHaveLength(3));
  },
};

/** One column of quotes, held to a readable width. */
export const List = {
  args: { layout: 'list', align: 'center' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const list = canvasElement.querySelector('grantcodes-testimonials > ul')!;
    await expect(list.getBoundingClientRect().width).toBeGreaterThan(300);
  },
};

export const NoHeading = {
  render: () => html`<grantcodes-testimonials variant="raised"><ul>${items(QUOTES.slice(0, 2))}</ul></grantcodes-testimonials>`,
};
