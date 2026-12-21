import { html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, userEvent, waitFor } from 'storybook/test';
import { Bell, House, Search, Settings, Sparkles, User } from '../../icons.js';
import type { GrantCodesAppBar } from './app-bar.component.js';
import type { GrantCodesDropdown } from '../dropdown/dropdown.component.js';
import './app-bar.js';
import './nav-link.js';
import '../avatar/avatar.js';
import '../button/button.js';
import '../dropdown/dropdown.js';
import '../menu-toggle/menu-toggle.js';
import '../sidebar/sidebar.js';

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

const computed = (root: HTMLElement, element: Element, property: 'backgroundColor' | 'color') =>
  resolveColor(root, getComputedStyle(element)[property]);

const links = (labels: string[]) =>
  labels.map((label) => html`<li><grantcodes-nav-link><a href="#${label.toLowerCase()}">${label}</a></grantcodes-nav-link></li>`);

const bar = (
  options: { color?: string; sticky?: boolean; transparent?: boolean; labels?: string[]; actions?: unknown } = {},
) => html`
  <grantcodes-app-bar color=${options.color ?? nothing} ?sticky=${options.sticky} ?transparent=${options.transparent}>
    <a slot="logo" href="/">MyApp</a>
    <grantcodes-menu-toggle slot="toggle"></grantcodes-menu-toggle>
    <nav slot="nav" aria-label="Main"><ul>${links(options.labels ?? ['Home', 'About', 'Features', 'Pricing'])}</ul></nav>
    <div slot="actions">${options.actions ?? html`<grantcodes-button><button type="button">Sign in</button></grantcodes-button>`}</div>
  </grantcodes-app-bar>
`;

const meta = {
  title: 'Components/App Bar',
  component: 'grantcodes-app-bar',
  parameters: { layout: 'fullscreen' },
};

export default meta;

/** Logo, nav and actions; the nav sits inline on wide bars and the toggle is hidden. */
export const Default = {
  render: () => bar(),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    if (appBar.getBoundingClientRect().width < 768) return;
    await expect(getComputedStyle(appBar.querySelector('[slot="toggle"]')!).display).toBe('none');
    await expect(appBar.querySelector('[slot="nav"]')).toBeVisible();
  },
};

/** Below 768px the toggle opens the nav as a panel under the bar; Escape closes it. */
export const NarrowMenu = {
  render: () => html`<div style="inline-size: 600px">${bar()}</div>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const nav = appBar.querySelector<HTMLElement>('[slot="nav"]')!;
    const toggle = appBar.querySelector('[slot="toggle"] button')!;
    const events: boolean[] = [];
    appBar.addEventListener('menu-toggle', (event: Event) => {
      if (event instanceof CustomEvent) events.push(event.detail.open);
    });

    await expect(nav).not.toBeVisible();
    await expect(toggle).toHaveAttribute('aria-controls', nav.id);
    await userEvent.click(toggle);
    await waitFor(() => expect(nav).toBeVisible());
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getBoundingClientRect().top).toBeGreaterThanOrEqual(appBar.getBoundingClientRect().bottom - 1);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await waitFor(() => expect(nav).not.toBeVisible());
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(events).toEqual([true, false]);

    // From the open toggle, Tab goes into the menu; Escape there brings focus back.
    await userEvent.click(toggle);
    await waitFor(() => expect(nav).toBeVisible());
    await userEvent.tab();
    await expect(nav.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(nav).not.toBeVisible());
    await expect(toggle).toHaveFocus();
  },
};

/** On phones the bar is the logo and toggle; the actions join the menu, which opens inside the bar. */
export const PhoneMenu = {
  render: () => html`<div style="inline-size: 375px">${bar()}</div>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const nav = appBar.querySelector<HTMLElement>('[slot="nav"]')!;
    const actions = appBar.querySelector<HTMLElement>('[slot="actions"]')!;
    const toggle = appBar.querySelector('[slot="toggle"] button')!;

    await waitFor(() => expect(actions).not.toBeVisible());
    const closed = appBar.getBoundingClientRect().height;
    await userEvent.click(toggle);
    await waitFor(() => expect(actions).toBeVisible());
    await expect(actions.getBoundingClientRect().top).toBeGreaterThan(nav.getBoundingClientRect().bottom - 1);
    await expect(actions.getBoundingClientRect().bottom).toBeLessThanOrEqual(appBar.getBoundingClientRect().bottom + 1);
    await expect(appBar.getBoundingClientRect().height).toBeGreaterThan(closed);
    await userEvent.click(toggle);
    await waitFor(() => expect(actions).not.toBeVisible());
  },
};

/**
 * Without a toggle there is no menu, so on phones the bar stays on one row: the actions at the
 * end, and the nav between them, scrolling sideways when it is long.
 */
export const PhoneWithoutToggle = {
  render: () => html`
    <div style="inline-size: 360px">
      <grantcodes-app-bar>
        <a slot="logo" href="/">MyApp</a>
        <nav slot="nav" aria-label="Main"><ul>${links(['Home', 'About', 'Features', 'Pricing'])}</ul></nav>
        <div slot="actions">
          <grantcodes-button variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label="Account">${unsafeSVG(User)}</grantcodes-icon></button></grantcodes-button>
        </div>
      </grantcodes-app-bar>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const nav = appBar.querySelector('[slot="nav"]')!;
    const logo = appBar.querySelector('[slot="logo"]')!.getBoundingClientRect();
    const actions = appBar.querySelector('[slot="actions"]')!.getBoundingClientRect();
    const bar = appBar.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(appBar).paddingInlineEnd);

    await expect(actions.top).toBeLessThan(logo.bottom);
    await expect(actions.bottom).toBeGreaterThan(logo.top);
    await expect(actions.right).toBeCloseTo(bar.right - padding, 0);
    await expect(nav.getBoundingClientRect().left).toBeGreaterThanOrEqual(logo.right);
    await expect(nav.getBoundingClientRect().right).toBeLessThanOrEqual(actions.left);
    await expect(nav.scrollWidth).toBeGreaterThan(nav.clientWidth);
  },
};

const iconButton = (icon: string, label: string) =>
  html`<grantcodes-button variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label=${label}>${unsafeSVG(icon)}</grantcodes-icon></button></grantcodes-button>`;

/** A long logo shrinks before anything else: the bar stays on one row and the title truncates. */
export const LongLogo = {
  render: () => html`
    <div style="inline-size: 360px">
      <grantcodes-app-bar sticky>
        <div slot="logo" style="gap: var(--g-spacing-xs)">
          <grantcodes-menu-toggle flush="start"></grantcodes-menu-toggle>
          <a href="/"><grantcodes-icon role="img" aria-label="Home">${unsafeSVG(House)}</grantcodes-icon></a>
          <h1 style="margin: 0; min-inline-size: 0; font: inherit; overflow-x: clip; text-overflow: ellipsis; white-space: nowrap">
            IndieWeb People (2)
          </h1>
        </div>
        <div slot="actions">
          ${iconButton(Search, 'Search')} ${iconButton(Bell, 'Notifications')} ${iconButton(Settings, 'Settings')}
          <grantcodes-avatar name="Tommy Tobasco" initials="TT" size="small"></grantcodes-avatar>
        </div>
      </grantcodes-app-bar>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const title = appBar.querySelector('h1')!;
    const logo = appBar.querySelector('[slot="logo"]')!.getBoundingClientRect();
    const actions = appBar.querySelector('[slot="actions"]')!.getBoundingClientRect();
    const bar = appBar.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(appBar).paddingInlineEnd);

    await expect(actions.top).toBeLessThan(logo.bottom);
    await expect(actions.right).toBeCloseTo(bar.right - padding, 0);
    await expect(logo.right).toBeLessThanOrEqual(actions.left);
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
  },
};

/**
 * `flush` on a toggle or ghost button that starts or ends the bar lines its icon up with the page
 * content below; the hover fill and focus ring reach into the bar's padding.
 */
export const PhoneFlush = {
  render: () => html`
    <div style="inline-size: 375px">
      <grantcodes-app-bar>
        <div slot="logo" style="gap: var(--g-spacing-sm)">
          <grantcodes-sidebar-toggle for="flush-sidebar" flush="start"></grantcodes-sidebar-toggle>
          <strong>MyApp</strong>
        </div>
        <div slot="actions">
          <grantcodes-button variant="ghost" color="neutral" flush="end"><button type="button"><grantcodes-icon role="img" aria-label="Ask">${unsafeSVG(Sparkles)}</grantcodes-icon></button></grantcodes-button>
        </div>
      </grantcodes-app-bar>
      <p data-content style="margin: 0; padding: var(--g-spacing-md)">Projects / Website / Settings</p>
      <grantcodes-sidebar id="flush-sidebar" aria-label="Navigation" style="--g-sidebar-breakpoint: 100000px">
        <dialog><nav slot="content"><a href="/">Dashboard</a></nav></dialog>
      </grantcodes-sidebar>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const toggle = appBar.querySelector('grantcodes-sidebar-toggle')!;
    await waitFor(() => expect(toggle).toBeVisible());
    const style = getComputedStyle(appBar);
    const bar = appBar.getBoundingClientRect();
    const left = bar.left + Number.parseFloat(style.paddingLeft);
    const right = bar.right - Number.parseFloat(style.paddingRight);
    const hamburger = toggle.querySelector('.icon')!.getBoundingClientRect();
    const action = appBar.querySelector('[slot="actions"] grantcodes-icon')!.getBoundingClientRect();

    await expect(Math.abs(hamburger.left - left)).toBeLessThanOrEqual(1);
    await expect(Math.abs(action.right - right)).toBeLessThanOrEqual(1);

    // The focus ring still fits inside the bar.
    for (const button of [toggle.querySelector('button')!, appBar.querySelector<HTMLElement>('[slot="actions"] button')!]) {
      button.focus({ focusVisible: true } as FocusOptions);
      const ring = getComputedStyle(button);
      const reach = Number.parseFloat(ring.outlineWidth) + Number.parseFloat(ring.outlineOffset);
      const box = button.getBoundingClientRect();
      await expect(reach).toBeGreaterThan(0);
      await expect(box.left - reach).toBeGreaterThanOrEqual(bar.left);
      await expect(box.right + reach).toBeLessThanOrEqual(bar.right);
    }
  },
};

/** Sticks to the top of the viewport while the page scrolls. */
export const Sticky = {
  render: () => html`
    <div style="min-height: 200vh;">
      ${bar({ sticky: true })}
      <p style="padding: 2rem;">Scroll down: the app bar stays at the top of the viewport.</p>
    </div>
  `,
};

/** For use over hero sections or coloured backgrounds. */
export const Transparent = {
  render: () => html`
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 400px;">
      ${bar({ transparent: true })}
    </div>
  `,
};

/**
 * `color="primary"` fills the bar with the theme primary. Logo, nav links, neutral buttons, the
 * menu toggle and focus rings use the knockout colour; menus opened from the bar keep the
 * surface colours.
 */
export const Primary = {
  render: () =>
    bar({
      color: 'primary',
      labels: ['Home', 'About'],
      actions: html`
        <grantcodes-dropdown placement="bottom-end">
          <grantcodes-button slot="trigger" variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label="Account menu">${unsafeSVG(User)}</grantcodes-icon></button></grantcodes-button>
          <div slot="menu">
            <button type="button">Account</button>
            <button type="button">Sign out</button>
          </div>
        </grantcodes-dropdown>
      `,
    }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector('grantcodes-app-bar')!;
    const dropdown = appBar.querySelector<GrantCodesDropdown>('grantcodes-dropdown')!;
    const primary = resolveColor(canvasElement, '--g-color-primary-500');
    const knockout = resolveColor(canvasElement, '--g-color-content-primary-knockout');

    await expect(computed(canvasElement, appBar, 'backgroundColor')).toBe(primary);
    await expect(computed(canvasElement, appBar.querySelector('a[slot="logo"]')!, 'color')).toBe(knockout);
    await expect(computed(canvasElement, appBar.querySelector('grantcodes-nav-link a')!, 'color')).toBe(knockout);
    await expect(computed(canvasElement, appBar.querySelector('grantcodes-button > button')!, 'color')).toBe(knockout);

    dropdown.open = true;
    const menu = dropdown.menu!;
    await waitFor(() => expect(menu.matches(':popover-open')).toBe(true));
    await expect(computed(canvasElement, menu, 'backgroundColor')).toBe(
      resolveColor(canvasElement, '--g-color-background-default'),
    );
    dropdown.open = false;
  },
};

/** A long nav scrolls sideways on wide bars, with a fade at the end. */
export const ManyNavItems = {
  render: () =>
    bar({
      labels: ['Home', 'About', 'Features', 'Pricing', 'Docs', 'Blog', 'Changelog', 'API', 'Support', 'Status'],
    }),
};

export const WithMultipleActions = {
  render: () =>
    bar({
      actions: html`
        <grantcodes-button><button type="button">Notifications</button></grantcodes-button>
        <grantcodes-button><button type="button">Settings</button></grantcodes-button>
        <grantcodes-button><button type="button">Profile</button></grantcodes-button>
      `,
    }),
};

/** A notched phone's insets, which desktop browsers never report, shaded over the story. */
const notched = (content: unknown, style = '') => html`
  <div
    class="device"
    style="position: relative; --g-safe-area-inset-top: 47px; --g-safe-area-inset-left: 44px; --g-safe-area-inset-right: 44px; ${style}"
  >
    ${content}
    <div
      aria-hidden="true"
      style="position: absolute; inset: 0; z-index: 1001; pointer-events: none;
        border-style: solid; border-color: rgb(0 0 0 / 0.25);
        border-width: var(--g-safe-area-inset-top) var(--g-safe-area-inset-right) 0 var(--g-safe-area-inset-left)"
    ></div>
  </div>
`;

/**
 * On a `viewport-fit=cover` page the bar pads its content clear of the notch and status bar, and
 * its background fills the area behind them. The story sets `--g-safe-area-inset-*` to a notched
 * phone's (the shaded bands); `0px` turns one off.
 */
export const AppBarSafeArea = {
  render: () => notched(bar({ color: 'primary', labels: ['Home', 'About'] })),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const device = canvasElement.querySelector<HTMLElement>('.device')!.getBoundingClientRect();
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const box = appBar.getBoundingClientRect();
    const logo = appBar.querySelector('[slot="logo"]')!.getBoundingClientRect();
    const toggle = appBar.querySelector('[slot="toggle"]')!;
    const end = (getComputedStyle(toggle).display === 'none' ? appBar.querySelector('[slot="actions"]')! : toggle)
      .getBoundingClientRect();

    // Full bleed, with the content inside the safe area.
    await expect(box.top).toBeCloseTo(device.top, 0);
    await expect(box.width).toBeCloseTo(device.width, 0);
    await expect(logo.top).toBeGreaterThanOrEqual(box.top + 47);
    await expect(logo.left).toBeGreaterThanOrEqual(box.left + 44);
    await expect(end.right).toBeLessThanOrEqual(box.right - 44);

    // A bar that is not at the top edge opts out.
    const padded = Number.parseFloat(getComputedStyle(appBar).paddingTop);
    appBar.style.setProperty('--g-safe-area-inset-top', '0px');
    await expect(Number.parseFloat(getComputedStyle(appBar).paddingTop)).toBeCloseTo(padded - 47, 0);
    appBar.style.removeProperty('--g-safe-area-inset-top');
  },
};

/**
 * A slim, full-width bar: set `--g-app-bar-padding-block`, `--g-app-bar-padding-inline` and
 * `--g-app-bar-max-inline-size` instead of `padding`, so the insets still apply.
 */
export const AppBarSlimSafeArea = {
  render: () =>
    notched(
      bar({ labels: ['Home', 'About'] }),
      '--g-app-bar-padding-block: var(--g-spacing-xs); --g-app-bar-padding-inline: var(--g-spacing-md); --g-app-bar-max-inline-size: 100%',
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const appBar = canvasElement.querySelector<GrantCodesAppBar>('grantcodes-app-bar')!;
    const box = appBar.getBoundingClientRect();
    const { paddingTop, paddingBottom } = getComputedStyle(appBar);

    // The slim padding with the top inset on top, and the logo at the side inset at any width.
    await expect(Number.parseFloat(paddingTop) - Number.parseFloat(paddingBottom)).toBeCloseTo(47, 0);
    await expect(appBar.querySelector('[slot="logo"]')!.getBoundingClientRect().left).toBeCloseTo(box.left + 44, 0);
  },
};
