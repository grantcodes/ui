import { html } from 'lit';
import './shape.js';
import '../hero/hero.js';
import '../crop/crop.js';
import '../divider/divider.js';

const meta = {
  title: 'Components/Shape',
  component: 'grantcodes-shape',
  parameters: { layout: 'fullscreen' },
};

export default meta;

/**
 * The topography background in a Hero's `background` slot: filled tints in grantcodes and grantina,
 * outlined contours in todomap, nothing in wireframe. Together with Crop it makes the personal hero.
 */
export const InHero = {
  render: () => html`
		<grantcodes-hero
			variant="plain"
			title="Hi! I'm Grant"
			subtitle="I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites."
		>
			<grantcodes-shape slot="background"></grantcodes-shape>
			<grantcodes-crop slot="media" style="max-inline-size: 22rem; margin-inline: auto;">
				<img src="https://i.pravatar.cc/640?img=12" alt="Portrait of Grant" width="640" height="640" />
			</grantcodes-crop>
		</grantcodes-hero>
		<grantcodes-divider></grantcodes-divider>
	`,
};
