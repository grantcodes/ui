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
 * @cssprop [--g-safe-area-inset-bottom=env(safe-area-inset-bottom)] - Added to the bottom padding, so a footer at the bottom of a `viewport-fit=cover` page clears the home indicator. Set `0px` on a footer that is not at the bottom edge.
 * @cssprop [--g-safe-area-inset-left=env(safe-area-inset-left)] - Minimum left padding.
 * @cssprop [--g-safe-area-inset-right=env(safe-area-inset-right)] - Minimum right padding.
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
