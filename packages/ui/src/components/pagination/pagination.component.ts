import { Elena } from '../../lib/elena.js';

/**
 * Previous and next links between pages of a list: a navigation landmark named "Pagination".
 * Leave out the link a page does not have; the next link stays at the end.
 *
 * ```html
 * <grantcodes-pagination>
 *   <grantcodes-button slot="previous"><a href="/blog/page/1" rel="prev">Previous</a></grantcodes-button>
 *   <grantcodes-button slot="next"><a href="/blog/page/3" rel="next">Next</a></grantcodes-button>
 * </grantcodes-pagination>
 * ```
 *
 * @displayName Pagination
 * @status beta
 * @slot previous - The link to the previous page, at the start.
 * @slot next - The link to the next page, at the end.
 */
export class GrantCodesPagination extends Elena(HTMLElement) {
  static tagName = 'grantcodes-pagination';

  // Defaults on internals, so a consumer's own role or aria-label still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (!this._internals) return;
    this._internals.role = 'navigation';
    this._internals.ariaLabel = 'Pagination';
  }
}
