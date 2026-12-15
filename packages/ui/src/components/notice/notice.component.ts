import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { generateId } from '../../lib/generate-id.js';
import { startViewTransition } from '../../lib/view-transition.js';

/**
 * An in-flow message with a variant icon. You write the heading and text; add a
 * `slot="dismiss"` button to let people close it, which removes the notice and fires `dismiss`.
 *
 * ```html
 * <grantcodes-notice variant="warning">
 *   <h2>Heads up</h2>
 *   <p>Your trial ends tomorrow.</p>
 *   <grantcodes-button slot="dismiss" variant="ghost" color="inherit"><button type="button"><grantcodes-icon role="img" aria-label="Dismiss"><svg …></svg></grantcodes-icon></button></grantcodes-button>
 * </grantcodes-notice>
 * ```
 *
 * @displayName Notice
 * @status beta
 * @slot - Heading and text.
 * @slot dismiss - A button that removes the notice.
 * @event dismiss - Just before the notice removes itself.
 */
export class GrantCodesNotice extends Elena(HTMLElement) {
  static tagName = 'grantcodes-notice';
  static props: (string | ElenaPropObject)[] = ['variant'];

  /**
   * Colour and icon.
   * @property
   */
  variant: 'info' | 'success' | 'warning' | 'danger' = 'info';

  // A default on internals, so a consumer's own role still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) this._internals.role = 'note';
    // Per instance, so two notices cannot abort each other's view transition.
    this.style.setProperty('--_notice-vt-name', generateId('notice-vt'));
    this.addEventListener('click', this._onClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
  }

  /** @internal */
  _onClick = (event: Event) => {
    const dismiss = this.querySelector(':scope > [slot="dismiss"]');
    if (!dismiss?.contains(event.target as Node)) return;
    this.dispatchEvent(new CustomEvent('dismiss', { bubbles: true, composed: true }));
    startViewTransition(() => this.remove());
  };
}
