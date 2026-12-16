import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { firstFocusable, isOpen, linkPopover, syncPopover } from '../../lib/anchored-popover.js';

/**
 * A panel of interactive content anchored to its trigger. You write the trigger (a button or
 * grantcodes-button) and the panel; the component makes the panel a native popover the trigger
 * toggles, so Escape, light dismiss, `aria-expanded` and focus return come from the browser.
 *
 * ```html
 * <grantcodes-popover>
 *   <grantcodes-button slot="trigger"><button type="button">Filters</button></grantcodes-button>
 *   <div slot="panel">…</div>
 * </grantcodes-popover>
 * ```
 *
 * @displayName Popover
 * @status beta
 * @slot trigger - The button that toggles the panel.
 * @slot panel - The panel; focus moves to its first control when it opens.
 * @event {CustomEvent<{ open: boolean }>} toggle - When the panel opens or closes; `detail.open` is the new state.
 * @cssprop [--g-popover-inline-size=auto] - Inline size of the panel.
 * @cssprop [--g-popover-max-inline-size] - Largest inline size of the panel.
 */
export class GrantCodesPopover extends Elena(HTMLElement) {
  static tagName = 'grantcodes-popover';
  static props: (string | ElenaPropObject)[] = ['open', 'placement'];

  /**
   * Whether the panel is showing; follows the panel however it opens or closes.
   * @property
   */
  open = false;

  /**
   * Where the panel sits relative to the trigger; it flips when there is no room.
   * @property
   */
  placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' = 'bottom-start';

  get trigger(): HTMLElement | null {
    return this.querySelector(':scope > [slot="trigger"]');
  }

  get panel(): HTMLElement | null {
    return this.querySelector(':scope > [slot="panel"]');
  }

  connectedCallback() {
    // Linked before Elena's first update, which shows the panel when `open` starts true.
    const { trigger, panel } = this;
    if (trigger && panel) {
      linkPopover(trigger, panel, 'popover');
      if (!panel.hasAttribute('tabindex')) panel.tabIndex = -1;
      panel.addEventListener('toggle', this._onToggle);
    }
    super.connectedCallback();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.panel?.removeEventListener('toggle', this._onToggle);
  }

  updated() {
    super.updated();
    syncPopover(this.panel, this.trigger, this.open);
  }

  /** @internal */
  _onToggle = (event: Event) => {
    const panel = this.panel;
    if (!panel || event.target !== panel) return;
    const open = isOpen(panel);
    if (open) (firstFocusable(panel) ?? panel).focus();
    if (open === this.open) return;
    this.open = open;
    this.dispatchEvent(new CustomEvent('toggle', { detail: { open }, bubbles: true, composed: true }));
  };
}
