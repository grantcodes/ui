import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect } from 'storybook/test';
import type { GrantCodesHero } from './hero.component.js';
import './hero.js';
import '../button/button.js';
import '../shape/shape.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-hero');

type StoryArgs = Partial<GrantCodesHero>;

const render = (props: StoryArgs, media: unknown = nothing) => html`
  <grantcodes-hero size=${props.size ?? nothing} align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
    <h1>Build something great</h1>
    <p>A personal web component library with a custom design system.</p>
    <grantcodes-button><a href="/docs">Get started</a></grantcodes-button>
    ${media}
  </grantcodes-hero>
`;

const meta = {
  title: 'Blocks/Hero',
  component: 'grantcodes-hero',
  args,
  argTypes,
  render: (props: StoryArgs) => render(props),
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

export const Default = {};

export const Centered = { args: { align: 'center' } };

/** Small: for inner page headers. */
export const Small = { args: { size: 'sm' } };

/** The page background instead of the brand surface, for a light, type-led hero. */
export const Plain = { args: { variant: 'plain' } };

/**
 * Media sits beside the text on wide screens and below it on narrow ones. The text stays
 * vertically centred, with its own spacing, however tall the media is.
 */
export const WithMedia = {
  args: { size: 'lg' },
  render: (props: StoryArgs) =>
    render(
      props,
      html`<img
        slot="media"
        src="https://picsum.photos/seed/grantcodes-hero/1200/900"
        alt="A laptop on a desk showing a task board"
        width="1200"
        height="900"
      />`,
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const hero = canvasElement.querySelector('grantcodes-hero')!;
    const heading = hero.querySelector('h1')!.getBoundingClientRect();
    const text = hero.querySelector('p')!.getBoundingClientRect();
    const gap = Number.parseFloat(getComputedStyle(hero.querySelector('p')!).marginBlockStart);
    await expect(text.top - heading.bottom).toBeCloseTo(gap, 0);
    if (window.innerWidth >= 768) {
      const media = hero.querySelector('img')!.getBoundingClientRect();
      await expect(media.left).toBeGreaterThan(heading.right);
    }
  },
};

/** A decorative shape behind the content. */
export const WithBackground = {
  render: (props: StoryArgs) =>
    render(props, html`<grantcodes-shape slot="background"></grantcodes-shape>`),
};
