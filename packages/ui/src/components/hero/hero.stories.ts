import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './hero.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-hero');

const meta = {
  title: 'Blocks/Hero',
  component: 'grantcodes-hero',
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
 * Default hero with title, subtitle, and CTA.
 */
export const Default = {
  args: {
    title: 'Build something great',
    subtitle: 'A personal web component library with a custom design system.',
    button: 'Get started',
    href: '/docs',
    size: 'md',
  },
};

/**
 * Centered hero — explicitly center-aligns text content.
 */
export const Centered = {
  args: {
    title: 'Build something great',
    subtitle: 'A personal web component library with a custom design system.',
    button: 'Get started',
    href: '/docs',
    size: 'md',
    center: true,
  },
};

/**
 * Hero with slotted content — custom HTML inside the hero.
 */
export const WithSlottedContent = {
  render: () => html`
		<grantcodes-hero
			title="Event countdown"
			subtitle="Something exciting is coming soon."
			center
		>
			<p style="font-size: 1.5rem; margin-top: 1rem;">Custom slotted content here</p>
		</grantcodes-hero>
	`,
};

/**
 * Small hero — useful for inner page headers.
 */
export const Small = {
  args: {
    title: 'About this project',
    subtitle: "A brief overview of what we're building.",
    size: 'sm',
  },
};

/**
 * Plain variant — the page background instead of the brand surface, for a light, type-led hero.
 */
export const Plain = {
  args: {
    title: 'Hi! I\u2019m Grant',
    subtitle:
      'I\u2019m a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites.',
    variant: 'plain',
  },
};

/**
 * Media in the `media` slot sits beside the text on wide screens and below it on narrow ones.
 */
export const WithMedia = {
  render: () => html`
		<grantcodes-hero
			title="Project tracking for small dev teams"
			subtitle="Tasks, docs and deploys in one place, from \u20ac4 per person a month."
			button="Start a free trial"
			href="/signup"
			size="lg"
		>
			<img
				slot="media"
				src="https://picsum.photos/seed/grantcodes-hero/1200/900"
				alt="A laptop on a desk showing a task board"
				width="1200"
				height="900"
			/>
		</grantcodes-hero>
	`,
};
