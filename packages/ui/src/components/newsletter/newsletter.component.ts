import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * An email signup section around a form you write: a heading, body copy, the form and an optional
 * `<small>` disclaimer. The form's label is visually hidden; the field and button sit on one row.
 *
 * ```html
 * <grantcodes-newsletter>
 *   <h2>Stay in touch</h2>
 *   <p>One email a month.</p>
 *   <form action="/subscribe" method="post">
 *     <label for="newsletter-email">Email address</label>
 *     <input id="newsletter-email" type="email" name="email" placeholder="you@example.com" autocomplete="email" required />
 *     <grantcodes-button><button type="submit">Subscribe</button></grantcodes-button>
 *   </form>
 *   <small>Unsubscribe any time.</small>
 * </grantcodes-newsletter>
 * ```
 *
 * @displayName Newsletter
 * @status beta
 * @slot - A heading, paragraphs, a form and an optional small print.
 */
export class GrantCodesNewsletter extends Elena(HTMLElement) {
  static tagName = 'grantcodes-newsletter';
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
  variant: 'page' | 'raised' | 'brand' = 'brand';
}
