import { html } from 'lit';
import './blob.js';

const meta = {
  title: 'Components/Blob',
  component: 'grantcodes-blob',
};

export default meta;

/**
 * Each blob is generated on load, so these three differ, and differ again on reload.
 */
export const Default = {
  render: () => html`
		<div style="display: flex; gap: var(--g-spacing-lg); flex-wrap: wrap;">
			${[12, 32, 47].map(
        (img) => html`<grantcodes-blob style="inline-size: 14rem;">
					<img src="https://i.pravatar.cc/480?img=${img}" alt="" width="480" height="480" />
				</grantcodes-blob>`,
      )}
		</div>
	`,
};

/**
 * A fixed `seed` gives the same blob every time.
 */
export const Seeded = {
  render: () => html`
		<grantcodes-blob seed="7" style="inline-size: 14rem;">
			<img src="https://i.pravatar.cc/480?img=12" alt="Portrait of Sam" width="480" height="480" />
		</grantcodes-blob>
	`,
};

/**
 * `animated` slowly turns the outline while the photo stays upright, so the crop shifts shape. It stays still under reduced motion.
 */
export const Animated = {
  render: () => html`
		<grantcodes-blob animated style="inline-size: 18rem;">
			<img src="https://i.pravatar.cc/480?img=12" alt="Portrait of Sam" width="480" height="480" />
		</grantcodes-blob>
	`,
};
