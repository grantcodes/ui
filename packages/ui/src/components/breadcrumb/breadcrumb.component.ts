import { Elena } from '../../lib/elena.js';

/**
 * A breadcrumb trail: a navigation landmark named "Breadcrumb" around an `<ol>` of links.
 * Mark the current page's link (or item) with `aria-current="page"`. On narrow screens only
 * the last two items show.
 *
 * ```html
 * <grantcodes-breadcrumb>
 *   <ol>
 *     <li><a href="/">Home</a></li>
 *     <li><a href="/blog">Blog</a></li>
 *     <li><a href="/blog/post" aria-current="page">Post</a></li>
 *   </ol>
 * </grantcodes-breadcrumb>
 * ```
 *
 * @displayName Breadcrumb
 * @status beta
 * @slot - One `<ol>` of `<li>` items.
 * @cssprop [--g-breadcrumb-separator="/"] - The separator, as a CSS string.
 */
export class GrantCodesBreadcrumb extends Elena(HTMLElement) {
  static tagName = 'grantcodes-breadcrumb';

  // Defaults on internals, so a consumer's own role or aria-label still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (!this._internals) return;
    this._internals.role = 'navigation';
    this._internals.ariaLabel = 'Breadcrumb';
  }
}
