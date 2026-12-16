import { html } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesDropdown } from './dropdown.component.js';
import type { GrantCodesPopover } from '../popover/popover.component.js';
import './dropdown.js';
import '../button/button.js';
import '../popover/popover.js';

const meta = {
  title: 'Components/Dropdown',
  component: 'grantcodes-dropdown',
};

export default meta;

const menu = (labels: string[]) =>
  html`<div slot="menu">${labels.map((label) => html`<button type="button">${label}</button>`)}</div>`;

const controlOf = (dropdown: GrantCodesDropdown) =>
  dropdown.querySelector<HTMLButtonElement>('[slot="trigger"] > button, button[slot="trigger"]')!;

const press = (target: Element, key: string) =>
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

/** The trigger toggles the menu natively; arrow keys move through the items. */
export const Dropdown = {
  render: () => html`
    <grantcodes-dropdown>
      <grantcodes-button slot="trigger"><button type="button">Open menu</button></grantcodes-button>
      ${menu(['Profile', 'Settings', 'Sign out'])}
    </grantcodes-dropdown>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const dropdown = canvasElement.querySelector<GrantCodesDropdown>('grantcodes-dropdown')!;
    const trigger = controlOf(dropdown);
    const toggles: boolean[] = [];
    const selected: string[] = [];
    dropdown.addEventListener('toggle', (event: Event) => {
      if (event instanceof CustomEvent) toggles.push(event.detail.open);
    });
    dropdown.addEventListener('select', (event: Event) => {
      if (event instanceof CustomEvent) selected.push(event.detail.item.textContent);
    });

    await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    await expect(dropdown.menu).toHaveAttribute('role', 'menu');
    await expect(trigger.popoverTargetElement).toBe(dropdown.menu);

    await userEvent.click(trigger);
    await waitFor(() => expect(document.activeElement?.textContent).toBe('Profile'));
    await expect(document.activeElement).toHaveAttribute('role', 'menuitem');

    press(document.activeElement!, 'ArrowDown');
    await expect(document.activeElement?.textContent).toBe('Settings');
    press(document.activeElement!, 'End');
    await expect(document.activeElement?.textContent).toBe('Sign out');
    press(document.activeElement!, 'ArrowDown');
    await expect(document.activeElement?.textContent).toBe('Profile');

    await userEvent.click(document.activeElement as HTMLElement);
    await waitFor(() => expect(dropdown.open).toBe(false));
    await expect(selected).toEqual(['Profile']);

    trigger.focus();
    press(trigger, 'ArrowUp');
    await waitFor(() => expect(document.activeElement?.textContent).toBe('Sign out'));
    await waitFor(() => expect(dropdown.open).toBe(true));
    // Synthetic key events skip default actions; hidePopover() is what Escape runs.
    dropdown.menu!.hidePopover();
    await waitFor(() => expect(toggles).toEqual([true, false, true, false]));
  },
};

/** Disabled items are skipped by the arrow keys. */
export const WithDisabledItems = {
  render: () => html`
    <grantcodes-dropdown open>
      <grantcodes-button slot="trigger"><button type="button">Actions</button></grantcodes-button>
      <div slot="menu">
        <button type="button">Edit</button>
        <button type="button">Duplicate</button>
        <button type="button" disabled>Archive</button>
        <button type="button" disabled>Delete</button>
      </div>
    </grantcodes-dropdown>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const dropdown = canvasElement.querySelector<GrantCodesDropdown>('grantcodes-dropdown')!;
    await expect(dropdown.items.map((item) => item.textContent)).toEqual(['Edit', 'Duplicate']);
  },
};

/** Links are items too. */
export const WithLinks = {
  render: () => html`
    <grantcodes-dropdown>
      <grantcodes-button slot="trigger"><button type="button">Account</button></grantcodes-button>
      <div slot="menu">
        <a href="#settings">Settings</a>
        <button type="button">Sign out</button>
      </div>
    </grantcodes-dropdown>
  `,
};

/** Near the corner of the viewport the menu flips to stay on screen. */
export const AutoTryFlip = {
  render: () => html`
    <div style="height: 100vh; overflow: hidden; display: flex; justify-content: flex-end; align-items: flex-end;">
      <grantcodes-dropdown placement="bottom-start" open>
        <grantcodes-button slot="trigger"><button type="button">Bottom start</button></grantcodes-button>
        ${menu(['Option 1', 'Option 2', 'Option 3'])}
      </grantcodes-dropdown>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const dropdown = canvasElement.querySelector<GrantCodesDropdown>('grantcodes-dropdown')!;
    await waitFor(() => expect(dropdown.menu!.matches(':popover-open')).toBe(true));
    const box = dropdown.menu!.getBoundingClientRect();
    await expect(box.bottom).toBeLessThanOrEqual(window.innerHeight);
    await expect(box.right).toBeLessThanOrEqual(window.innerWidth);
  },
};

export const ManyItems = {
  render: () => html`
    <grantcodes-dropdown>
      <grantcodes-button slot="trigger"><button type="button">Select country</button></grantcodes-button>
      ${menu([
        'United States',
        'United Kingdom',
        'Canada',
        'Australia',
        'Germany',
        'France',
        'Spain',
        'Italy',
        'Japan',
        'South Korea',
      ])}
    </grantcodes-dropdown>
  `,
};

/** The menu and a popover panel share the md shadow. */
export const MatchesPopoverShadow = {
  render: () => html`
    <grantcodes-popover>
      <button slot="trigger" type="button">Popover</button>
      <div slot="panel">Panel</div>
    </grantcodes-popover>
    <grantcodes-dropdown>
      <grantcodes-button slot="trigger"><button type="button">Open menu</button></grantcodes-button>
      ${menu(['Profile', 'Settings'])}
    </grantcodes-dropdown>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const popover = canvasElement.querySelector<GrantCodesPopover>('grantcodes-popover')!;
    const dropdown = canvasElement.querySelector<GrantCodesDropdown>('grantcodes-dropdown')!;
    popover.open = true;
    await waitFor(() => expect(popover.panel!.matches(':popover-open')).toBe(true));
    const panelShadow = getComputedStyle(popover.panel!).boxShadow;
    dropdown.open = true;
    await waitFor(() => expect(dropdown.menu!.matches(':popover-open')).toBe(true));
    await expect(panelShadow).not.toBe('none');
    await expect(getComputedStyle(dropdown.menu!).boxShadow).toBe(panelShadow);
  },
};

const styleRules = (rules: CSSRuleList): CSSStyleRule[] =>
  [...rules].flatMap((rule) => {
    if (rule instanceof CSSStyleRule) return [rule];
    if (rule instanceof CSSImportRule) return rule.styleSheet ? styleRules(rule.styleSheet.cssRules) : [];
    return rule instanceof CSSGroupingRule ? styleRules(rule.cssRules) : [];
  });

/** Items hover and press with the same tint as the ghost buttons beside the trigger. */
export const MatchesGhostButtonHover = {
  render: () => html`
    <grantcodes-button variant="ghost" color="neutral"><button type="button">Reply</button></grantcodes-button>
    <grantcodes-dropdown open>
      <grantcodes-button slot="trigger" variant="ghost" color="neutral"><button type="button">More</button></grantcodes-button>
      ${menu(['Edit', 'Delete'])}
    </grantcodes-dropdown>
  `,
  play: async () => {
    // A play function can't force :hover or :active, so check the item state rules.
    const fillOf = (state: RegExp) =>
      [...document.styleSheets]
        .flatMap((sheet) => styleRules(sheet.cssRules))
        .filter(({ selectorText }) => /\[role="menuitem"\]/.test(selectorText) && state.test(selectorText))
        .map(({ style }) => style.backgroundColor)
        .filter(Boolean);
    await expect(fillOf(/:hover/)).toEqual(['var(--g-color-background-tint-hover)']);
    await expect(fillOf(/:active/)).toEqual(['var(--g-color-background-tint-active)']);
  },
};
