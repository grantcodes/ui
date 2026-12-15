import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Headline numbers in a grid. Write a heading and a `<dl>` of groups, each a label (`<dt>`), its
 * value (`<dd>`, shown large above the label) and optional context (a second `<dd>`).
 *
 * ```html
 * <grantcodes-stats>
 *   <h2>In numbers</h2>
 *   <dl>
 *     <div><dt>Uptime</dt><dd>99.9%</dd><dd>Last 12 months</dd></div>
 *   </dl>
 * </grantcodes-stats>
 * ```
 *
 * @displayName Stats
 * @status beta
 * @slot - An optional heading and a description list of stats.
 */
export class GrantCodesStats extends Elena(HTMLElement) {
  static tagName = 'grantcodes-stats';
  static props: (string | ElenaPropObject)[] = ['columns', 'align', 'variant'];

  /**
   * Most columns in the grid (1-6); fewer when the space is narrow.
   * @property
   */
  columns = 4;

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
