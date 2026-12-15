import { Elena } from '../../lib/elena.js';

/**
 * Styles a navigation link like a ghost button for an app bar. Mark the current page with
 * `aria-current="page"` on the link.
 *
 * @displayName Nav link
 * @status beta
 * @slot - One `<a>`.
 */
export class GrantCodesNavLink extends Elena(HTMLElement) {
  static tagName = 'grantcodes-nav-link';
}
