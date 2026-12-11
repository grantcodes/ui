import { html } from 'lit';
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
			title="Hi! I'm Grant"
			subtitle="I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites."
		>
			<grantcodes-shape slot="background"></grantcodes-shape>
			<grantcodes-blob slot="media" style="max-inline-size: 22rem; margin-inline: auto;">
				<img src="https://i.pravatar.cc/640?img=12" alt="Portrait of Grant" width="640" height="640" />
			</grantcodes-blob>
		</grantcodes-hero>
		<hr />
	`,
};

/**
 * `animated` slowly stretches each ring out of step with its neighbours, and the portrait's blob slowly turns. Both stay still
 * under reduced motion.
 */
export const Animated = {
  render: () => html`
		<grantcodes-hero
			variant="plain"
			title="Hi! I'm Grant"
			subtitle="I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites."
		>
			<grantcodes-shape slot="background" animated></grantcodes-shape>
			<grantcodes-blob slot="media" animated style="max-inline-size: 22rem; margin-inline: auto;">
				<img src="https://i.pravatar.cc/640?img=12" alt="Portrait of Grant" width="640" height="640" />
			</grantcodes-blob>
		</grantcodes-hero>
	`,
};
