import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Groups related buttons and links, joined or spaced. A labelled group with native Tab
 * navigation, not a toolbar: give it an `aria-label`.
 *
 * @displayName Button group
 * @status beta
 * @slot - Buttons and links, each with its own accessible name.
 * @cssprop [--g-button-group-gap=var(--g-spacing-sm)] - Spacing in the spaced variant.
 */
export class GrantCodesButtonGroup extends Elena(HTMLElement) {
  static tagName = 'grantcodes-button-group';
  static props: (string | ElenaPropObject)[] = ['variant', 'orientation'];

  /**
   * `joined` buttons share borders; `spaced` buttons sit apart.
   * @property
   */
  variant: 'joined' | 'spaced' = 'joined';

  /**
   * Layout direction.
   * @property
   */
  orientation: 'horizontal' | 'vertical' = 'horizontal';

  // A default on internals, so a consumer's own role still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) this._internals.role = 'group';
  }
}
