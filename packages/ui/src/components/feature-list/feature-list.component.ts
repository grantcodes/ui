import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A grid of features. Write a heading, an optional lead paragraph and a `<ul>` whose items hold an
 * optional icon, a heading and a description. A link in an item's heading makes the whole item
 * clickable.
 *
 * ```html
 * <grantcodes-feature-list columns="3">
 *   <h2>Why us</h2>
 *   <ul>
 *     <li>
 *       <grantcodes-icon><svg …></svg></grantcodes-icon>
 *       <h3><a href="/speed">Fast</a></h3>
 *       <p>Pages load in under a second.</p>
 *     </li>
 *   </ul>
 * </grantcodes-feature-list>
 * ```
 *
 * @displayName Feature list
 * @status beta
 * @slot - A heading, an optional paragraph and a list of features.
 */
export class GrantCodesFeatureList extends Elena(HTMLElement) {
  static tagName = 'grantcodes-feature-list';
  static props: (string | ElenaPropObject)[] = ['columns', 'align', 'variant'];

  /**
   * Most columns in the grid (1-4); fewer when the space is narrow.
   * @property
   */
  columns = 3;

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
