import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Pricing tiers side by side. Write a heading, an optional lead paragraph and a `<ul>` with one
 * item per tier: a heading, the price line (the price in `<strong>`), an optional description,
 * a `<ul>` of features and a button. Mark the recommended tier with `data-highlighted` and a
 * feature it lacks with `data-excluded` (announced as "Not included").
 *
 * ```html
 * <grantcodes-pricing>
 *   <h2>Plans</h2>
 *   <ul>
 *     <li data-highlighted>
 *       <h3>Pro</h3>
 *       <p><strong>$19</strong> / month</p>
 *       <ul>
 *         <li>Unlimited projects</li>
 *         <li data-excluded>SLA guarantee</li>
 *       </ul>
 *       <grantcodes-button block><a href="/pro">Choose Pro</a></grantcodes-button>
 *     </li>
 *   </ul>
 * </grantcodes-pricing>
 * ```
 *
 * @displayName Pricing
 * @status beta
 * @slot - A heading, an optional paragraph and a list of tiers.
 */
export class GrantCodesPricing extends Elena(HTMLElement) {
  static tagName = 'grantcodes-pricing';
  static props: (string | ElenaPropObject)[] = ['align', 'variant'];

  /**
   * Alignment of the heading, text and content.
   * @property
   */
  align: 'start' | 'center' = 'start';

  /**
   * Background surface of the section.
   * @property
   */
  variant: 'page' | 'raised' | 'brand' = 'page';
}
