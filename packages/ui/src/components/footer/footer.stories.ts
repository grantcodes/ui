import { html } from 'lit';
import { expect } from 'storybook/test';
import './footer.js';

const meta = {
  title: 'Components/Footer',
  component: 'grantcodes-footer',
};

export default meta;

const columns = html`
	<grantcodes-footer-column>
		<h3>Company</h3>
		<ul>
			<li><a href="/about">About Us</a></li>
			<li><a href="/team">Team</a></li>
			<li><a href="/careers">Careers</a></li>
			<li><a href="/press">Press</a></li>
		</ul>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Product</h3>
		<ul>
			<li><a href="/features">Features</a></li>
			<li><a href="/pricing">Pricing</a></li>
			<li><a href="/docs">Documentation</a></li>
			<li><a href="/api">API</a></li>
		</ul>
	</grantcodes-footer-column>

	<grantcodes-footer-column>
		<h3>Support</h3>
		<ul>
			<li><a href="/help">Help Center</a></li>
			<li><a href="/contact">Contact</a></li>
			<li><a href="/status">Status</a></li>
			<li><a href="/security">Security</a></li>
		</ul>
	</grantcodes-footer-column>
`;

/**
 * Basic footer with three columns
 */
export const Footer = {
  render: () => html`
		<grantcodes-footer>
			${columns}

			<div slot="bottom">
				<p>&copy; 2024 MyCompany. All rights reserved.</p>
			</div>
		</grantcodes-footer>
	`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [first, second] = [...canvasElement.querySelectorAll('grantcodes-footer-column')].map((column) =>
      column.getBoundingClientRect(),
    );
    const bottom = canvasElement.querySelector('[slot="bottom"]')!.getBoundingClientRect();
    if (window.innerWidth >= 768) await expect(second.top).toBe(first.top);
    await expect(bottom.top).toBeGreaterThan(first.bottom);
  },
};

/**
 * Footer with four columns
 */
export const FourColumns = {
  render: () => html`
		<grantcodes-footer columns="4">
			${columns}

			<div slot="bottom">
				<p>&copy; 2024 Company Name</p>
				<div style="display: flex; gap: 1rem;">
					<a href="/twitter">Twitter</a>
					<a href="/github">GitHub</a>
					<a href="/linkedin">LinkedIn</a>
				</div>
			</div>
		</grantcodes-footer>
	`,
};

/**
 * Footer with social links in bottom section
 */
export const WithSocialLinks = {
  render: () => html`
		<grantcodes-footer>
			${columns}

			<div slot="bottom" style="display: flex; gap: 0.5rem; align-items: center;">
				<span>&copy; 2024 MyApp</span>
				<span>•</span>
				<a href="/privacy">Privacy</a>
				<span>•</span>
				<a href="/terms">Terms</a>
			</div>

			<!-- <div slot="bottom" style="display: flex; gap: 1rem; font-size: 1.5rem;">
				<a href="https://twitter.com">🐦</a>
				<a href="https://github.com">🐙</a>
				<a href="https://linkedin.com">💼</a>
				<a href="https://discord.com">💬</a>
			</div> -->
		</grantcodes-footer>
	`,
};

/**
 * Simple footer with minimal content
 */
export const Minimal = {
  render: () => html`
		<grantcodes-footer columns="1">
			<grantcodes-footer-column>
				<p style="text-align: center;">&copy; 2024 MyCompany. All rights reserved.</p>
				<ul style="justify-content: center;">
					<li><a href="/privacy">Privacy Policy</a></li>
					<li><a href="/terms">Terms of Service</a></li>
					<li><a href="/contact">Contact</a></li>
				</ul>
			</grantcodes-footer-column>
		</grantcodes-footer>
	`,
};

/**
 * Footer with rich content including description
 */
export const WithDescription = {
  render: () => html`
		<grantcodes-footer>
			<grantcodes-footer-column>
				<h3>MyCompany</h3>
				<p>Building amazing products that help teams work better together.</p>
			</grantcodes-footer-column>

			${columns}

			<div slot="bottom">
				<p>&copy; 2024 MyCompany, Inc. All rights reserved.</p>
			</div>
			<div slot="bottom">
				<a href="/privacy">Privacy</a> • <a href="/terms">Terms</a> • <a href="/cookies">Cookies</a>
			</div>
		</grantcodes-footer>
	`,
};

/**
 * On a `viewport-fit=cover` page the footer pads its content clear of the home indicator and, in
 * landscape, the notch, and its background fills the area behind them. Desktop browsers report
 * no insets, so the story sets `--g-safe-area-inset-*` to a notched phone's (the shaded bands);
 * `0px` turns one off.
 */
export const FooterSafeArea = {
  parameters: { layout: 'fullscreen' },
  render: () => html`
    <div
      class="device"
      style="position: relative; --g-safe-area-inset-bottom: 21px; --g-safe-area-inset-left: 47px; --g-safe-area-inset-right: 47px"
    >
      <grantcodes-footer>
        ${columns}
        <div slot="bottom"><p>&copy; 2024 MyCompany. All rights reserved.</p></div>
      </grantcodes-footer>
      <div
        aria-hidden="true"
        style="position: absolute; inset: 0; pointer-events: none; border-style: solid; border-color: rgb(0 0 0 / 0.25);
          border-width: 0 var(--g-safe-area-inset-right) var(--g-safe-area-inset-bottom) var(--g-safe-area-inset-left)"
      ></div>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const device = canvasElement.querySelector<HTMLElement>('.device')!.getBoundingClientRect();
    const footer = canvasElement.querySelector<HTMLElement>('grantcodes-footer')!;
    const box = footer.getBoundingClientRect();
    const bottom = footer.querySelector('[slot="bottom"]')!.getBoundingClientRect();
    const first = footer.querySelector('grantcodes-footer-column')!.getBoundingClientRect();

    // Full bleed, with the content inside the safe area.
    await expect(box.bottom).toBeCloseTo(device.bottom, 0);
    await expect(box.width).toBeCloseTo(device.width, 0);
    await expect(bottom.bottom).toBeLessThanOrEqual(box.bottom - 21);
    await expect(first.left).toBeGreaterThanOrEqual(box.left + 47);
    await expect(bottom.right).toBeLessThanOrEqual(box.right - 47);

    // A footer that is not at the bottom edge opts out.
    const padded = Number.parseFloat(getComputedStyle(footer).paddingBottom);
    footer.style.setProperty('--g-safe-area-inset-bottom', '0px');
    await expect(Number.parseFloat(getComputedStyle(footer).paddingBottom)).toBeCloseTo(padded - 21, 0);
    footer.style.removeProperty('--g-safe-area-inset-bottom');
  },
};
