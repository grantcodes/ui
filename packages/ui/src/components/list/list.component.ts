import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A list of rows, divided by lines. Write one `<ol>` or `<ul>` inside it; each `<li>` holds a
 * grantcodes-list-item. The native list gives the semantics, so they work without JavaScript.
 *
 * ```html
 * <grantcodes-list>
 *   <ul>
 *     <li><grantcodes-list-item><a href="/inbox">Inbox</a></grantcodes-list-item></li>
 *     <li><grantcodes-list-item><a href="/archive">Archive</a></grantcodes-list-item></li>
 *   </ul>
 * </grantcodes-list>
 * ```
 *
 * @displayName List
 * @status beta
 * @slot - One `<ol>` or `<ul>` of `<li>` items, each holding a grantcodes-list-item.
 */
export class GrantCodesList extends Elena(HTMLElement) {
  static tagName = 'grantcodes-list';
  static props: (string | ElenaPropObject)[] = ['plain'];

  /**
   * Removes the dividers between items, e.g. for navigation lists.
   * @property
   */
  plain = false;
}
