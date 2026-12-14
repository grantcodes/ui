import grantcodes from '@grantcodes/style-dictionary/grantcodes/json';
import todomap from '@grantcodes/style-dictionary/todomap/json';
import wireframe from '@grantcodes/style-dictionary/wireframe/json';
import { css, html, LitElement } from 'lit';
import { expect, waitFor } from 'storybook/test';
import '../../.storybook/components/color-group.component.js';

const COLOR_PREFIX = 'g-color-';

const filterByColorPrefixes = (tokens: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(tokens).filter(([key]) => key.startsWith(COLOR_PREFIX)));

const themeColors = {
  grantcodes: filterByColorPrefixes(grantcodes),
  wireframe: filterByColorPrefixes(wireframe),
  todomap: filterByColorPrefixes(todomap),
};

// Color Palette Component
class ColorPalette extends LitElement {
  declare theme: string;

  static styles = css`
		:host {
			display: block;
			padding: 2rem;
			background: var(--g-color-background-default, #fff);
			color: var(--g-color-content-default, #333);
		}

		.banner {
			margin-bottom: 2rem;
			padding: 1rem;
			background: var(--g-color-background-subtle, #f5f5f5);
			border-radius: 0.5rem;
			border: 1px solid var(--g-color-border-default, #ccc);
		}

		.theme-title {
			margin: 0;
			font-weight: 600;
			color: var(--g-color-content-default, #333);
			font-size: 1rem;
		}

		.theme-hint {
			margin: 0.5rem 0 0 0;
			color: var(--g-color-content-subtle, #666);
			font-size: 0.875rem;
		}
	`;

  static properties = {
    theme: { type: String },
  };

  constructor() {
    super();
    this.theme = 'grantcodes';
  }

  /** Groups by the token's first segment: scales (primary, secondary, …), utility, and the
   * semantic background, border and content colours. */
  getColorGroups() {
    const currentThemeColors = themeColors[this.theme as keyof typeof themeColors] ?? themeColors.grantcodes;
    const colorGroups: Record<string, Record<string, { value: unknown; tokenName: string }>> = {};
    for (const [tokenName, value] of Object.entries(currentThemeColors)) {
      const [group = 'other', ...rest] = tokenName.replace(COLOR_PREFIX, '').split('-');
      colorGroups[group] ??= {};
      colorGroups[group][rest.join('-') || group] = { value, tokenName };
    }
    return colorGroups;
  }

  render() {
    const colorGroups = this.getColorGroups();
    const themeDisplay = this.theme.charAt(0).toUpperCase() + this.theme.slice(1);

    return html`
			<div class="banner">
				<p class="theme-title">
					<strong>Current Theme:</strong> ${themeDisplay}
				</p>
				<p class="theme-hint">
					Use the theme picker in the toolbar to switch between themes.
				</p>
			</div>

			${Object.entries(colorGroups).map(([groupKey, colors]: any) => {
        if (Object.keys(colors).length === 0) return null;

        const title = groupKey
          .split('-')
          .map((word: any) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        return html`
					<color-group
						.title=${title}
						.colors=${colors}
					></color-group>
				`;
      })}
		`;
  }
}
customElements.define('color-palette', ColorPalette);

// This default export determines where your story goes in the story list
const meta = {
  title: 'Styles/Colors',
  parameters: {
    docs: {
      description: {
        component:
          'Color palette from the design system. Colors update based on the selected theme in the Storybook toolbar.',
      },
    },
  },
};

export default meta;

// Main colors story that responds to theme changes
export const AllColors = {
  render: (_args: any, context: any) => {
    const theme = context.globals?.theme || 'grantcodes';
    return html`<color-palette .theme=${theme}></color-palette>`;
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const palette = canvasElement.querySelector('color-palette')!;
    await waitFor(() => expect(palette.shadowRoot?.querySelectorAll('color-group').length).toBeGreaterThan(3));
  },
};
