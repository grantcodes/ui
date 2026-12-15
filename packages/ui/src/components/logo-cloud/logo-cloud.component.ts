import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A row of customer or partner logos, greyscale until hovered when linked. Write an optional
 * label paragraph and a `<ul>` of images (or links around images).
 *
 * ```html
 * <grantcodes-logo-cloud>
 *   <p>Trusted by</p>
 *   <ul>
 *     <li><a href="https://acme.example"><img src="/acme.svg" alt="Acme" /></a></li>
 *   </ul>
 * </grantcodes-logo-cloud>
 * ```
 *
 * @displayName Logo cloud
 * @status beta
 * @slot - An optional paragraph and a list of logos.
 */
export class GrantCodesLogoCloud extends Elena(HTMLElement) {
  static tagName = 'grantcodes-logo-cloud';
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
