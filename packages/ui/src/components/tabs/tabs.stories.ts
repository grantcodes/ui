import { html } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import './tabs.js';

const meta = {
  title: 'Components/Tabs',
  component: 'grantcodes-tabs',
};

export default meta;

/** Arrow keys, Home and End move focus; Enter, Space or a click selects. */
export const Tabs = {
  render: () => html`
    <grantcodes-tabs label="Plans">
      <div slot="tabs">
        <button type="button">Monthly</button>
        <button type="button">Yearly</button>
        <button type="button">Lifetime</button>
      </div>
      <section><p>Pay month to month and cancel any time.</p></section>
      <section><p>Two months free when you pay for a year.</p></section>
      <section><p>Pay once, keep it forever.</p></section>
    </grantcodes-tabs>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const tabs = Array.from(canvasElement.querySelectorAll<HTMLElement>('[role="tab"]'));
    await waitFor(() => expect(tabs).toHaveLength(3));
    await expect(canvasElement.querySelector('[role="tablist"]')).toHaveAccessibleName('Plans');
    await expect(
      canvasElement.querySelector('[role="tabpanel"]:not([hidden])'),
    ).toHaveAccessibleName('Monthly');

    await userEvent.click(tabs[0]!);
    await userEvent.keyboard('{ArrowRight}');
    await expect(tabs[1]).toHaveFocus();
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
    await userEvent.keyboard('{End}');
    await expect(tabs[2]).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(tabs[0]).toHaveFocus();
    await userEvent.keyboard('{Home}{ArrowLeft}');
    await expect(tabs[2]).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(tabs[2]).toHaveAttribute('aria-selected', 'true'));
    await expect(tabs[2]).toHaveAttribute('tabindex', '0');
    await expect(
      canvasElement.querySelector('[role="tabpanel"]:not([hidden])'),
    ).toHaveAccessibleName('Lifetime');

    // Tab leaves the tab list for the panel.
    await userEvent.tab();
    await expect(document.activeElement).toHaveAttribute('role', 'tabpanel');

    // Also from a tab that has focus but is not selected; coming back lands on the selected tab.
    await userEvent.click(tabs[2]!);
    await userEvent.keyboard('{Home}');
    await expect(tabs[0]).toHaveFocus();
    await userEvent.tab();
    await expect(document.activeElement).toHaveAccessibleName('Lifetime');
    await expect(document.activeElement).toHaveAttribute('role', 'tabpanel');
    await userEvent.tab({ shift: true });
    await expect(tabs[2]).toHaveFocus();
  },
};

/** A long row scrolls sideways instead of wrapping. */
export const ManyTabs = {
  render: () => html`
    <div style="max-inline-size: 24rem">
      <grantcodes-tabs label="Months">
        <div slot="tabs">
          ${['January', 'February', 'March', 'April', 'May', 'June'].map((month) => html`<button type="button">${month}</button>`)}
        </div>
        ${['January', 'February', 'March', 'April', 'May', 'June'].map((month) => html`<section><p>${month} report</p></section>`)}
      </grantcodes-tabs>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const row = canvasElement.querySelector<HTMLElement>('[slot="tabs"]')!;
    await expect(row.scrollWidth).toBeGreaterThan(row.clientWidth);
  },
};

const accountNav = html`
  <nav slot="tabs" aria-label="Account settings">
    <a href="#profile" aria-current="page">Profile</a>
    <a href="#security">Security</a>
    <a href="#membership">Membership</a>
  </nav>
  <section><p>Your name, photo and bio.</p></section>
`;

/** The computed style of the first match in a story. */
const styleOf = (canvas: HTMLElement, selector: string) =>
  window.getComputedStyle(canvas.querySelector(selector) as Element);

/** A `<nav>` of links for routed views: no tab roles or arrow keys, and `aria-current` marks the page. */
export const Nav = {
  render: () => html`<grantcodes-tabs>${accountNav}</grantcodes-tabs>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [current, next] = Array.from(canvasElement.querySelectorAll<HTMLElement>('nav a'));
    await waitFor(() =>
      expect(canvasElement.querySelector('grantcodes-tabs')).toHaveAttribute('hydrated'),
    );
    await expect(
      canvasElement.querySelector('[role="tablist"], [role="tab"], [role="tabpanel"]'),
    ).toBeNull();
    await expect(canvasElement.querySelector('section')).not.toHaveAttribute('hidden');
    await expect(styleOf(canvasElement, 'a[aria-current]').opacity).toBe('1');
    await expect(styleOf(canvasElement, 'a:not([aria-current])').opacity).not.toBe('1');

    // Links keep the normal Tab order; arrow keys do nothing.
    current?.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(current).toHaveFocus();
    await userEvent.tab();
    await expect(next).toHaveFocus();
    await expect(next).not.toHaveAttribute('tabindex');
  },
};

/** A padded track with the selected tab raised. */
export const SegmentedTabs = {
  render: () => html`
    <grantcodes-tabs label="Show" variant="segmented">
      <div slot="tabs">
        <button type="button">Todos</button>
        <button type="button">Lists</button>
      </div>
      <section><p>Your todos.</p></section>
      <section><p>Your lists.</p></section>
    </grantcodes-tabs>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[role="tab"]')).toHaveLength(2));
    const track = styleOf(canvasElement, '[slot="tabs"]');
    const selected = styleOf(canvasElement, '[aria-selected="true"]');
    // Nested corners: inner radius is the track radius less its padding.
    await expect(parseFloat(selected.borderTopLeftRadius)).toBeCloseTo(
      Math.max(0, parseFloat(track.borderTopLeftRadius) - parseFloat(track.paddingTop)),
    );
    await expect(selected.boxShadow).not.toBe('none');
    await expect(styleOf(canvasElement, '[aria-selected="false"]').boxShadow).toBe('none');
  },
};

/** The segmented look on a `<nav>` of links. */
export const SegmentedNav = {
  render: () => html`<grantcodes-tabs variant="segmented">${accountNav}</grantcodes-tabs>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(styleOf(canvasElement, 'a[aria-current]').boxShadow).not.toBe('none');
    await expect(styleOf(canvasElement, 'a:not([aria-current])').boxShadow).toBe('none');
  },
};
