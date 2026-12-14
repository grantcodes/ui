import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import './shape.js';
import '../blob/blob.js';
import '../hero/hero.js';

const meta = {
  title: 'Components/Shape',
  component: 'grantcodes-shape',
  parameters: { layout: 'fullscreen' },
};

export default meta;

/**
 * The topography background in a Hero's `background` slot: filled tints in grantcodes and grantina,
 * outlined contours in todomap, nothing in wireframe. With a Blob portrait it makes the personal hero.
 */
export const InHero = {
  render: () => html`
		<grantcodes-hero
			variant="plain"
		>
			<h1>Hi! I'm Grant</h1>
			<p>I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites.</p>
			<grantcodes-shape slot="background"></grantcodes-shape>
			<grantcodes-blob slot="media" style="max-inline-size: 22rem; margin-inline: auto;">
				<img src="https://i.pravatar.cc/640?img=12" alt="Portrait of Grant" width="640" height="640" />
			</grantcodes-blob>
		</grantcodes-hero>
		<hr />
	`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const shape = canvasElement.querySelector('grantcodes-shape')!;
    await waitFor(() => expect(shape.querySelectorAll('svg').length).toBeGreaterThan(0));
    await expect(getComputedStyle(shape).position).toBe('absolute');
  },
};

/**
 * `animated` slowly stretches each ring out of step with its neighbours, and the portrait's blob slowly turns. Both stay still
 * under reduced motion.
 */
export const Animated = {
  render: () => html`
		<grantcodes-hero
			variant="plain"
		>
			<h1>Hi! I'm Grant</h1>
			<p>I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites.</p>
			<grantcodes-shape slot="background" animated></grantcodes-shape>
			<grantcodes-blob slot="media" animated style="max-inline-size: 22rem; margin-inline: auto;">
				<img src="https://i.pravatar.cc/640?img=12" alt="Portrait of Grant" width="640" height="640" />
			</grantcodes-blob>
		</grantcodes-hero>
	`,
};
