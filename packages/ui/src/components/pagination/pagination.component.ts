import { Elena, type ElenaPropObject, html, nothing } from '@elenajs/core';
import { restoreNested } from '../../lib/restore-nested.js';
import '../button/button.js';

/**
 * Previous and next links between pages of a list.
 *
 * ```html
 * <grantcodes-pagination previous="/blog/page/1" next="/blog/page/3"></grantcodes-pagination>
 * ```
 *
 * @displayName Pagination
 * @status beta
 */
export class GrantCodesPagination extends Elena(HTMLElement) {
  static tagName = 'grantcodes-pagination';
  static props: (string | ElenaPropObject)[] = ['previous', 'next'];

  /**
   * URL of the previous page; no link without it.
   * @property
   */
  previous = '';

  /**
   * URL of the next page; no link without it.
   * @property
   */
  next = '';

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) {
      this._internals.role = 'navigation';
      this._internals.ariaLabel = 'Pagination';
    }
  }

  updated() {
    super.updated();
    restoreNested(this);
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    return html`
      ${this.previous ? html`<grantcodes-button class="previous" href="${this.previous}">Previous</grantcodes-button>` : nothing}
      ${this.next ? html`<grantcodes-button class="next" href="${this.next}">Next</grantcodes-button>` : nothing}
    `;
  }
}
