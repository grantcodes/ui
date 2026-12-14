import { html } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesPopover } from './popover.component.js';
import './popover.js';
import '../button/button.js';

const meta = {
  title: 'Components/Popover',
  component: 'grantcodes-popover',
};

export default meta;

const control = (popover: GrantCodesPopover) =>
  popover.querySelector<HTMLButtonElement>('[slot="trigger"] > button, button[slot="trigger"]')!;

/** The trigger toggles the panel natively; focus moves into the panel when it opens. */
export const InteractiveForm = {
  render: () => html`
    <grantcodes-popover>
      <grantcodes-button slot="trigger"><button type="button">Edit profile</button></grantcodes-button>
      <form slot="panel" @submit=${(event: SubmitEvent) => event.preventDefault()}>
        <label>
          Name
          <input name="name" value="Grant" />
        </label>
        <grantcodes-button><button type="submit">Save</button></grantcodes-button>
      </form>
    </grantcodes-popover>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const popover = canvasElement.querySelector<GrantCodesPopover>('grantcodes-popover')!;
    const toggles: boolean[] = [];
    popover.addEventListener('toggle', (event: Event) => {
      if (event instanceof CustomEvent) toggles.push(event.detail.open);
    });
    const button = control(popover);
    await expect(button.popoverTargetElement).toBe(popover.panel);

    await userEvent.click(button);
    await waitFor(() => expect(popover.open).toBe(true));
    await expect(document.activeElement).toBe(popover.querySelector('input'));
    // Only a dialog dims and blurs the page.
    const backdrop = getComputedStyle(popover.panel!, '::backdrop');
    await expect(backdrop.backdropFilter).toBe('none');
    await expect(backdrop.backgroundColor).toBe('rgba(0, 0, 0, 0)');

    // Synthetic key events skip default actions; hidePopover() is what Escape runs.
    popover.panel!.hidePopover();
    await waitFor(() => expect(popover.open).toBe(false));
    await waitFor(() => expect(toggles).toEqual([true, false]));
  },
};

/** Each placement, near the edges of the viewport; the panel flips when it has no room. */
export const ViewportEdges = {
  render: () => html`
    <div dir="rtl" style="display: flex; justify-content: space-between; gap: 1rem; padding: 1rem;">
      ${['bottom-start', 'bottom-end', 'top-start', 'top-end'].map(
        (placement) => html`
          <grantcodes-popover placement=${placement}>
            <button slot="trigger">${placement}</button>
            <div slot="panel" style="max-block-size: 12rem; inline-size: min(18rem, 80vw);">
              ${Array.from({ length: 20 }, (_, index) => html`<p>Scrollable content ${index + 1}</p>`)}
            </div>
          </grantcodes-popover>
        `,
      )}
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const popovers = [...canvasElement.querySelectorAll<GrantCodesPopover>('grantcodes-popover')];
    await expect(popovers).toHaveLength(4);
    for (const popover of popovers) {
      await userEvent.click(control(popover));
      await waitFor(() => expect(popover.open).toBe(true));
      const panel = popover.panel!.getBoundingClientRect();
      await expect(panel.left).toBeGreaterThanOrEqual(0);
      await expect(panel.right).toBeLessThanOrEqual(window.innerWidth);
    }
  },
};

/** The `open` property opens the panel too. */
export const OpenProperty = {
  render: () => html`
    <grantcodes-popover open>
      <button slot="trigger" type="button">Custom control</button>
      <div slot="panel"><button type="button">First action</button></div>
    </grantcodes-popover>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const popover = canvasElement.querySelector<GrantCodesPopover>('grantcodes-popover')!;
    await waitFor(() => expect(popover.panel!.matches(':popover-open')).toBe(true));
    const trigger = control(popover).getBoundingClientRect();
    const panel = popover.panel!.getBoundingClientRect();
    await expect(panel.top).toBeGreaterThanOrEqual(trigger.bottom);
  },
};
