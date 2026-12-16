import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { controlOf, isOpen, linkPopover, syncPopover } from '../../lib/anchored-popover.js';

const ITEM = ':scope > :is(button, a[href])';

// Alt+Arrow and friends belong to the browser (history, text selection).
const hasModifier = (event: KeyboardEvent) =>
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;

/**
 * A menu of actions anchored to its trigger. You write the trigger and a menu element holding
 * buttons or links; the component makes the menu a native popover the trigger toggles, gives it
 * menu semantics and arrow-key focus, and closes it when an item is chosen.
 *
 * ```html
 * <grantcodes-dropdown>
 *   <grantcodes-button slot="trigger"><button type="button">Account</button></grantcodes-button>
 *   <div slot="menu">
 *     <a href="/settings">Settings</a>
 *     <button type="button">Sign out</button>
 *   </div>
 * </grantcodes-dropdown>
 * ```
 *
 * @displayName Dropdown
 * @status beta
 * @slot trigger - The button that toggles the menu.
 * @slot menu - The menu: its direct button and link children are the items.
 * @event {CustomEvent<{ open: boolean }>} toggle - When the menu opens or closes; `detail.open` is the new state.
 * @event {CustomEvent<{ item: HTMLElement }>} select - When an item is chosen; `detail.item` is the item.
 */
export class GrantCodesDropdown extends Elena(HTMLElement) {
  static tagName = 'grantcodes-dropdown';
  static props: (string | ElenaPropObject)[] = ['open', 'placement'];

  /**
   * Whether the menu is showing; follows the menu however it opens or closes.
   * @property
   */
  open = false;

  /**
   * Where the menu sits relative to the trigger; it flips when there is no room.
   * @property
   */
  placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' = 'bottom-start';

  get trigger(): HTMLElement | null {
    return this.querySelector(':scope > [slot="trigger"]');
  }

  get menu(): HTMLElement | null {
    return this.querySelector(':scope > [slot="menu"]');
  }

  /** The enabled items, in order. */
  get items(): HTMLElement[] {
    return [...(this.menu?.querySelectorAll<HTMLElement>(ITEM) ?? [])].filter(
      (item) => !item.matches(':disabled, [aria-disabled="true"]'),
    );
  }

  connectedCallback() {
    // Linked before Elena's first update, which shows the menu when `open` starts true.
    const { trigger, menu } = this;
    if (trigger && menu) {
      linkPopover(trigger, menu, 'dropdown');
      menu.setAttribute('role', 'menu');
      for (const item of menu.querySelectorAll<HTMLElement>(ITEM)) {
        item.setAttribute('role', 'menuitem');
        item.tabIndex = -1;
      }
      controlOf(trigger).setAttribute('aria-haspopup', 'menu');
      menu.addEventListener('toggle', this._onToggle);
      menu.addEventListener('click', this._onSelect);
    }
    this.addEventListener('keydown', this._onKeydown);
    super.connectedCallback();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.menu?.removeEventListener('toggle', this._onToggle);
    this.menu?.removeEventListener('click', this._onSelect);
    this.removeEventListener('keydown', this._onKeydown);
  }

  updated() {
    super.updated();
    syncPopover(this.menu, this.trigger, this.open);
  }

  /** @internal */
  _onToggle = (event: Event) => {
    const menu = this.menu;
    if (!menu || event.target !== menu) return;
    const open = isOpen(menu);
    if (open && !menu.contains(document.activeElement)) this.items[0]?.focus();
    if (open === this.open) return;
    this.open = open;
    this.dispatchEvent(new CustomEvent('toggle', { detail: { open }, bubbles: true, composed: true }));
  };

  /** @internal */
  _onSelect = (event: Event) => {
    const item = this.items.find((candidate) => candidate.contains(event.target as Node));
    if (!item) return;
    this.dispatchEvent(new CustomEvent('select', { detail: { item }, bubbles: true, composed: true }));
    this.menu?.hidePopover();
  };

  /** @internal */
  _onKeydown = (event: KeyboardEvent) => {
    if (hasModifier(event)) return;
    const items = this.items;
    const menu = this.menu;
    const inMenu = Boolean(menu?.contains(event.target as Node));
    const index = items.indexOf(event.target as HTMLElement);
    let next: HTMLElement | undefined;

    if (!inMenu && this.trigger?.contains(event.target as Node)) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      menu?.showPopover();
      next = event.key === 'ArrowDown' ? items[0] : items.at(-1);
    } else if (inMenu) {
      if (event.key === 'ArrowDown') next = items[(index + 1) % items.length];
      else if (event.key === 'ArrowUp') next = items[(index - 1 + items.length) % items.length];
      else if (event.key === 'Home') next = items[0];
      else if (event.key === 'End') next = items.at(-1);
      else return;
    } else {
      return;
    }
    event.preventDefault();
    next?.focus();
  };
}
