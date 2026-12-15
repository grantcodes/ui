import { Elena } from '../../lib/elena.js';

/**
 * A breadcrumb trail: a navigation landmark named "Breadcrumb" around an `<ol>` of links.
 * Mark the current page's link (or item) with `aria-current="page"`. A trail too long for its
 * container stays on one line and scrolls, starting with the current item in view.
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
    this._showCurrent();
    if (!this._internals) return;
    this._internals.role = 'navigation';
    this._internals.ariaLabel = 'Breadcrumb';
  }

  /**
   * Scrolls the list just far enough to show the current item, its start first if it is wider
   * than the list. Not scrollIntoView(), which would scroll the page too.
   * @internal
   */
  _showCurrent() {
    const list = this.querySelector(':scope > ol');
    const current = list?.querySelector('[aria-current]')?.closest('li') ?? list?.lastElementChild;
    if (!list || !current || list.scrollWidth <= list.clientWidth) return;
    const style = getComputedStyle(list);
    const box = list.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    const toStart = item.left - box.left - Number.parseFloat(style.paddingLeft);
    const toEnd = item.right - box.right + Number.parseFloat(style.paddingRight);
    list.scrollLeft +=
      style.direction === 'rtl' ? Math.min(0, Math.max(toStart, toEnd)) : Math.max(0, Math.min(toStart, toEnd));
  }
}
