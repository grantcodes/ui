import { Elena } from '../../lib/elena.js';

/**
 * One column of footer links: a heading and a list.
 *
 * @displayName Footer column
 * @status beta
 * @slot - A heading and a `<ul>` of links, or a paragraph.
 */
export class GrantCodesFooterColumn extends Elena(HTMLElement) {
  static tagName = 'grantcodes-footer-column';
}
