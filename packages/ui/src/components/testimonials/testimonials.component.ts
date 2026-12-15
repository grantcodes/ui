import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Quotes from customers. Write a heading and a `<ul>` of `<figure>`s, each a `<blockquote>`
 * and a `<figcaption>` (usually a grantcodes-person).
 *
 * ```html
 * <grantcodes-testimonials>
 *   <h2>Loved by teams</h2>
 *   <ul>
 *     <li>
 *       <figure>
 *         <blockquote><p>It just works.</p></blockquote>
 *         <figcaption><grantcodes-person name="Ada" job="CTO" size="small"></grantcodes-person></figcaption>
 *       </figure>
 *     </li>
 *   </ul>
 * </grantcodes-testimonials>
 * ```
 *
 * @displayName Testimonials
 * @status beta
 * @slot - An optional heading and a list of quotes.
 */
export class GrantCodesTestimonials extends Elena(HTMLElement) {
  static tagName = 'grantcodes-testimonials';
  static props: (string | ElenaPropObject)[] = ['layout', 'align', 'variant'];

  /**
   * `cards` in a grid, or a single-column `list`.
   * @property
   */
  layout: 'cards' | 'list' = 'cards';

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
