import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A list of rows, divided by lines. Its children are grantcodes-list-items.
 *
 * @displayName List
 * @status beta
 * @slot - grantcodes-list-item rows.
 */
export class GrantCodesList extends Elena(HTMLElement) {
  static tagName = 'grantcodes-list';
  static props: (string | ElenaPropObject)[] = ['plain'];

  /**
   * Removes the dividers between items, e.g. for navigation lists.
   * @property
   */
  plain = false;

  // A default on internals, so a consumer's own role still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) this._internals.role = 'list';
  }
}
