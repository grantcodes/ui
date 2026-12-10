import { html } from 'lit';
import './crop.js';

const meta = {
  title: 'Components/Crop',
  component: 'grantcodes-crop',
};

export default meta;

/**
 * Crops a photo to the theme's shape: a blob in grantcodes, an arch in grantina, a map pin in todomap and a
 * rounded rectangle in wireframe.
 */
export const Default = {
  render: () => html`
		<grantcodes-crop style="inline-size: 16rem;">
			<img src="https://i.pravatar.cc/480?img=12" alt="Portrait of Sam" width="480" height="480" />
		</grantcodes-crop>
	`,
};
