import { html } from 'lit';
import './divider.js';

const meta = {
  title: 'Components/Divider',
  component: 'grantcodes-divider',
};

export default meta;

/**
 * The theme's signature divider. Switch themes in the toolbar: a squiggle in grantcodes, a rule with a
 * diamond in grantina, a dotted route in todomap and a plain line in wireframe.
 */
export const Default = {
  render: () => html`
		<p>Hi! I'm Grant. I make fun, accessible, sustainable websites.</p>
		<grantcodes-divider style="margin-block: var(--g-spacing-xl);"></grantcodes-divider>
		<p>Here's what I've been working on lately.</p>
	`,
};
