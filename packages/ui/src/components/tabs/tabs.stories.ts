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
    await expect(canvasElement.querySelector('[role="tabpanel"]:not([hidden])')).toHaveAccessibleName('Monthly');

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
    await expect(canvasElement.querySelector('[role="tabpanel"]:not([hidden])')).toHaveAccessibleName('Lifetime');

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
