import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { expect, waitFor } from 'storybook/test';
import { User } from '../../icons.js';
import type { GrantCodesButton } from '../button/button.component.js';
import type { GrantCodesDropdown } from '../dropdown/dropdown.component.js';
import './app-bar.js';
import './nav-link.js';
import '../button/button.js';
import '../dropdown/dropdown.js';
import '../icon/icon.js';

/** Resolves a colour or colour token to its computed sRGB value, so colour spaces compare equal. */
const resolveColor = (root: HTMLElement, color: string) => {
  const probe = document.createElement('span');
  const value = color.startsWith('--') ? `var(${color})` : color;
  probe.style.color = `color-mix(in srgb, ${value} 100%, transparent)`;
  root.append(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved;
};

const computed = (
  root: HTMLElement,
  element: Element,
  property: 'backgroundColor' | 'color' | 'outlineColor',
) => resolveColor(root, getComputedStyle(element)[property]);

const meta = {
  title: 'Components/App Bar',
  component: 'grantcodes-app-bar',
  parameters: { layout: 'fullscreen' },
};

export default meta;

/**
 * Basic app bar with logo, navigation links, and a sign in action.
 * Nav links use <grantcodes-nav-link> for consistent ghost button styling.
 */
export const Default = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/">MyApp</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/">Home</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/features">Features</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/pricing">Pricing</a></grantcodes-nav-link>
			</div>
			<div slot="actions">
				<grantcodes-button>Sign In</grantcodes-button>
			</div>
		</grantcodes-app-bar>
	`,
};

/**
 * Navigation using a <ul> list — matches the real-world pattern from the Astro site.
 * Each <li> wraps a <grantcodes-nav-link> so styling works through the shadow boundary.
 */
export const WithListNav = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/">MyApp</a>
			<ul slot="nav">
				<li><grantcodes-nav-link><a href="/docs">Docs</a></grantcodes-nav-link></li>
				<li><grantcodes-nav-link><a href="/blog">Blog</a></grantcodes-nav-link></li>
				<li><grantcodes-nav-link><a href="/changelog">Changelog</a></grantcodes-nav-link></li>
			</ul>
			<div slot="actions">
				<grantcodes-button>Sign In</grantcodes-button>
			</div>
		</grantcodes-app-bar>
	`,
};

/**
 * Sticky app bar that stays at the top of the viewport when scrolling.
 */
export const Sticky = {
  render: () => html`
		<div style="min-height: 200vh;">
			<grantcodes-app-bar sticky>
				<a slot="logo" href="/">MyApp</a>
				<div slot="nav">
					<grantcodes-nav-link><a href="/">Home</a></grantcodes-nav-link>
					<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
					<grantcodes-nav-link><a href="/features">Features</a></grantcodes-nav-link>
					<grantcodes-nav-link><a href="/pricing">Pricing</a></grantcodes-nav-link>
				</div>
				<div slot="actions">
					<grantcodes-button>Sign In</grantcodes-button>
				</div>
			</grantcodes-app-bar>
			<p style="padding: 2rem;">
				Scroll down to see the sticky app bar remain at the top of the viewport.
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
				habitant morbi tristique senectus et netus et malesuada fames ac turpis
				egestas.
			</p>
		</div>
	`,
};

/**
 * Transparent app bar for use over hero sections or colored backgrounds.
 */
export const Transparent = {
  render: () => html`
		<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 400px;">
			<grantcodes-app-bar transparent>
				<a slot="logo" href="/">MyApp</a>
				<div slot="nav">
					<grantcodes-nav-link><a href="/">Home</a></grantcodes-nav-link>
					<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
					<grantcodes-nav-link><a href="/features">Features</a></grantcodes-nav-link>
				</div>
				<div slot="actions">
					<grantcodes-button>Sign Up</grantcodes-button>
				</div>
			</grantcodes-app-bar>
		</div>
	`,
};

/**
 * `color="primary"` fills the bar with the theme primary. Logo, nav links, neutral
 * buttons, the menu toggle and focus rings use the knockout colour; menus opened from
 * the bar keep the surface colours.
 */
export const Primary = {
  render: () => html`
		<grantcodes-app-bar color="primary">
			<a slot="logo" href="/">MyApp</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/">Home</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
			</div>
			<div slot="actions">
				<grantcodes-dropdown placement="bottom-end">
					<grantcodes-button slot="trigger" variant="ghost" color="neutral">
						<grantcodes-icon role="img" aria-label="Account menu">${unsafeHTML(User)}</grantcodes-icon>
					</grantcodes-button>
					<div slot="menu">
						<grantcodes-dropdown-item>Account</grantcodes-dropdown-item>
						<grantcodes-dropdown-item>Sign out</grantcodes-dropdown-item>
					</div>
				</grantcodes-dropdown>
			</div>
		</grantcodes-app-bar>
	`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const bar = canvasElement.querySelector('grantcodes-app-bar')!;
    const button = bar.querySelector<GrantCodesButton>('grantcodes-button')!;
    const dropdown = bar.querySelector<GrantCodesDropdown>('grantcodes-dropdown')!;
    await button.updateComplete;
    const primary = resolveColor(canvasElement, '--g-color-primary-500');
    const knockout = resolveColor(canvasElement, '--g-color-content-primary-knockout');
    const shadow = bar.shadowRoot!;
    const inner = button.shadowRoot!.querySelector<HTMLElement>('.button')!;

    await expect(computed(canvasElement, shadow.querySelector('.app-bar')!, 'backgroundColor')).toBe(primary);
    await expect(computed(canvasElement, bar.querySelector('a[slot="logo"]')!, 'color')).toBe(knockout);
    await expect(computed(canvasElement, bar.querySelector('grantcodes-nav-link a')!, 'color')).toBe(knockout);
    await expect(computed(canvasElement, inner, 'color')).toBe(knockout);
    const toggle = shadow.querySelector('grantcodes-menu-toggle')!.shadowRoot!.querySelector('button')!;
    await expect(computed(canvasElement, toggle, 'color')).toBe(knockout);

    button.focus();
    await expect(inner.matches(':focus-visible')).toBe(true);
    // The focus ring transitions its colour in.
    await Promise.all(inner.getAnimations().map((animation) => animation.finished));
    await expect(computed(canvasElement, inner, 'outlineColor')).toBe(knockout);
    inner.blur();

    dropdown.open = true;
    const menu = dropdown.shadowRoot!.querySelector('.dropdown__menu')!;
    await waitFor(() => expect(menu.matches(':popover-open')).toBe(true));
    await expect(computed(canvasElement, menu, 'backgroundColor')).toBe(
      resolveColor(canvasElement, '--g-color-background-default'),
    );
    await expect(computed(canvasElement, menu, 'color')).toBe(
      resolveColor(canvasElement, '--g-color-content-default'),
    );
    // Menu items, buttons and focus rings fall back to their normal tokens.
    await expect(getComputedStyle(menu).getPropertyValue('--_surface-content')).toBe('');
    dropdown.open = false;
  },
};

/**
 * Many nav items demonstrating horizontal scroll overflow on desktop.
 * When the viewport is wide enough for desktop mode but too narrow for all
 * items, the nav becomes horizontally scrollable with a subtle fade affordance
 * at the right edge and styled thin scrollbars.
 */
export const ManyNavItems = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/">MyApp</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/">Home</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/about">About</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/features">Features</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/pricing">Pricing</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/docs">Docs</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/blog">Blog</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/changelog">Changelog</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/api">API</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/support">Support</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/status">Status</a></grantcodes-nav-link>
			</div>
			<div slot="actions">
				<grantcodes-button>Sign In</grantcodes-button>
			</div>
		</grantcodes-app-bar>
	`,
  parameters: {
    docs: {
      description: {
        story:
          'Resize the viewport to see the nav items become horizontally scrollable on desktop with a right-edge fade affordance and thin scrollbar.',
      },
    },
  },
};

/**
 * App bar with multiple action buttons.
 */
export const WithMultipleActions = {
  render: () => html`
		<grantcodes-app-bar>
			<a slot="logo" href="/">Dashboard</a>
			<div slot="nav">
				<grantcodes-nav-link><a href="/">Overview</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/analytics">Analytics</a></grantcodes-nav-link>
				<grantcodes-nav-link><a href="/reports">Reports</a></grantcodes-nav-link>
			</div>
			<div slot="actions">
				<grantcodes-button>Notifications</grantcodes-button>
				<grantcodes-button>Settings</grantcodes-button>
				<grantcodes-button>Profile</grantcodes-button>
			</div>
		</grantcodes-app-bar>
	`,
};
