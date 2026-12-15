import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * The page footer: a landmark with columns of links (grantcodes-footer-column) and an optional
 * `slot="bottom"` row for copyright and social links.
 *
 * @displayName Footer
 * @status beta
 * @slot - grantcodes-footer-column children.
 * @slot bottom - A full-width row under the columns.
 */
export class GrantCodesFooter extends Elena(HTMLElement) {
  static tagName = 'grantcodes-footer';
  static props: (string | ElenaPropObject)[] = ['columns'];

  /**
   * Most columns side by side; narrower footers wrap to fewer.
   * @property
   */
  columns = 3;

  // A default on internals, so a consumer's own role still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) this._internals.role = 'contentinfo';
  }
}
