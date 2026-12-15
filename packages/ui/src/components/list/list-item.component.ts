import { Elena } from '../../lib/elena.js';

/**
 * One row of a grantcodes-list. Content without a slot is the title; put a link there to make
 * the whole row clickable (controls in other regions stay operable), and mark the current page
 * with `aria-current="page"` on that link.
 *
 * ```html
 * <grantcodes-list-item>
 *   <grantcodes-avatar slot="start" name="Ada"></grantcodes-avatar>
 *   <a href="/inbox" aria-current="page">Inbox</a>
 *   <span slot="description">3 unread</span>
 *   <grantcodes-badge slot="end">3</grantcodes-badge>
 * </grantcodes-list-item>
 * ```
 *
 * @displayName List item
 * @status beta
 * @slot - The title: text or one element, often a link.
 * @slot start - Leading media: avatar, icon, checkbox or time.
 * @slot description - Secondary text and badges, in a wrapping row under the title.
 * @slot end - Trailing actions, counts or meta.
 */
export class GrantCodesListItem extends Elena(HTMLElement) {
  static tagName = 'grantcodes-list-item';

  // A default on internals, so a consumer's own role still wins.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) this._internals.role = 'listitem';
  }
}
