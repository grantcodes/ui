import { Elena } from '../../lib/elena.js';

/**
 * Sizes an SVG to the surrounding text (1em square) and colours it with `currentColor`.
 * Give it `role="img"` and an `aria-label` when it carries meaning, or `aria-hidden="true"`.
 *
 * @displayName Icon
 * @status beta
 * @slot - One `<svg>`.
 */
export class GrantCodesIcon extends Elena(HTMLElement) {
  static tagName = 'grantcodes-icon';
}
