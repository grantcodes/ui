import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A call-to-action section: a heading, body copy and buttons you write.
 *
 * ```html
 * <grantcodes-cta variant="brand">
 *   <h2>Ready to start?</h2>
 *   <p>Try it free for 30 days.</p>
 *   <grantcodes-button-group variant="spaced">
 *     <grantcodes-button><a href="/signup">Sign up</a></grantcodes-button>
 *     <grantcodes-button variant="ghost" color="inherit"><a href="/contact">Contact us</a></grantcodes-button>
 *   </grantcodes-button-group>
 * </grantcodes-cta>
 * ```
 *
 * @displayName Call to action
 * @status beta
 * @slot - A heading, paragraphs and a button group or button.
 */
export class GrantCodesCta extends Elena(HTMLElement) {
  static tagName = 'grantcodes-cta';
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
