import { html } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesSidebar } from './sidebar.js';
import './sidebar.js';

const meta = {
  title: 'Components/Sidebar',
  component: 'grantcodes-sidebar',
};

export default meta;

// The breakpoint is viewport-based, so the drawer stories raise it to stay compact inside
// Storybook's wide preview iframe.
const drawerBreakpoint = '--g-sidebar-breakpoint: 100000px;';

const panel = html`
  <dialog>
    <h2 slot="header" style="margin: 0">Together</h2>
    <nav slot="content" aria-label="Primary navigation">
      <ul style="margin: 0; padding: 0; list-style: none; display: grid; gap: 0.75rem">
        <li><a href="/">Dashboard</a></li>
        <li><a href="/projects">Projects</a></li>
        <li><a href="/tasks">Tasks</a></li>
        <li><a href="/settings">Settings</a></li>
      </ul>
    </nav>
    <div slot="footer"><a href="/account">Account</a></div>
  </dialog>
`;

/** A drawer: the toggle opens it modally, Escape closes it and focus returns to the toggle. */
export const Drawer = {
  render: () => html`
    <div style="display: flex; min-height: 32rem;">
      <grantcodes-sidebar id="navigation" aria-label="Navigation" style=${drawerBreakpoint}>${panel}</grantcodes-sidebar>
      <main style="flex: 1; padding: 2rem">
        <p><grantcodes-sidebar-toggle for="navigation"></grantcodes-sidebar-toggle></p>
        <h1>Dashboard</h1>
      </main>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const sidebar = canvasElement.querySelector<GrantCodesSidebar>('grantcodes-sidebar')!;
    const toggle = canvasElement.querySelector('grantcodes-sidebar-toggle')!;
    await waitFor(() => expect(toggle).toBeVisible());
    const button = () => toggle.querySelector('button')!;
    await userEvent.click(button());
    await waitFor(() => expect(sidebar.open).toBe(true));
    await expect(sidebar.dialog!.matches(':modal')).toBe(true);
    await expect(sidebar.dialog).toHaveAccessibleName('Navigation');
    // A drawer at the side dims the page without blurring it.
    await expect(getComputedStyle(sidebar.dialog!, '::backdrop').backdropFilter).toBe('none');
    await waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'true'));

    // Synthetic Escape does not reach the native dialog; its cancel event is what Escape fires.
    sidebar.dialog!.dispatchEvent(new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(sidebar.open).toBe(false));
    await expect(sidebar.dialog!.open).toBe(false);
    await waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(document.activeElement).toBe(button()));
  },
};

/** `controlled` leaves `open` to the page, which follows `drawer-toggle`. */
export const Controlled = {
  render: () => html`
    <div style="display: flex; min-height: 32rem; gap: 1rem">
      <grantcodes-sidebar
        id="controlled-navigation"
        aria-label="Navigation"
        controlled
        style=${drawerBreakpoint}
        @drawer-toggle=${(event: CustomEvent<{ open: boolean }>) => {
          (event.currentTarget as GrantCodesSidebar).open = event.detail.open;
        }}
      >${panel}</grantcodes-sidebar>
      <grantcodes-sidebar-toggle for="controlled-navigation"></grantcodes-sidebar-toggle>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const sidebar = canvasElement.querySelector<GrantCodesSidebar>('grantcodes-sidebar')!;
    await userEvent.click(canvasElement.querySelector('grantcodes-sidebar-toggle button')!);
    await waitFor(() => expect(sidebar.dialog!.matches(':modal')).toBe(true));
    sidebar.dialog!.dispatchEvent(new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(sidebar.dialog!.open).toBe(false));
  },
};

/** Wide: the panel sits beside the page and the toggle is hidden. Long labels truncate. */
export const WidePanel = {
  render: () => html`
    <div style="display: flex; height: 16rem;">
      <grantcodes-sidebar id="wide-navigation" aria-label="Navigation" style="--g-sidebar-breakpoint: 0px">
        <dialog>
          <nav slot="content">
            <a href="/#long" style="display: block; overflow-x: clip; text-overflow: ellipsis; white-space: nowrap"
              >A really quite long channel name that overflows the sidebar</a
            >
          </nav>
        </dialog>
      </grantcodes-sidebar>
      <main style="flex: 1; padding: 2rem">
        <grantcodes-sidebar-toggle for="wide-navigation"></grantcodes-sidebar-toggle>
        <h1>Fixed sidebar width</h1>
      </main>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const sidebar = canvasElement.querySelector<GrantCodesSidebar>('grantcodes-sidebar')!;
    const link = sidebar.querySelector('a')!;
    await expect(sidebar.dialog!.open).toBe(true);
    await expect(sidebar.dialog!.matches(':modal')).toBe(false);
    // Showing the panel in flow leaves focus where the page had it.
    await expect(sidebar.dialog!.contains(document.activeElement)).toBe(false);
    await expect(sidebar.getBoundingClientRect().width).toBeCloseTo(
      Number.parseFloat(getComputedStyle(sidebar).flexBasis),
      1,
    );
    await expect(link.scrollWidth).toBeGreaterThan(link.clientWidth);
    await expect(canvasElement.querySelector('grantcodes-sidebar-toggle')).not.toBeVisible();
  },
};

/** The content region scrolls on its own; header and footer stay put. */
export const LongContent = {
  render: () => html`
    <div style="display: flex; height: 24rem;">
      <grantcodes-sidebar aria-label="Navigation" style="--g-sidebar-breakpoint: 0px">
        <dialog>
          <h2 slot="header" style="margin: 0">Together</h2>
          <nav slot="content">
            ${Array.from({ length: 40 }, (_, index) => html`<p><a href="/#${index}">Navigation item ${index + 1}</a></p>`)}
          </nav>
          <div slot="footer"><button type="button">Sign out</button></div>
        </dialog>
      </grantcodes-sidebar>
      <main style="padding: 2rem"><h1>Independent content scroll</h1></main>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const content = canvasElement.querySelector<HTMLElement>('[slot="content"]')!;
    await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
    await expect(canvasElement.querySelector('[slot="footer"]')).toBeVisible();
  },
};
