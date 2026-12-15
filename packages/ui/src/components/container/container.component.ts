import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Centres content at the page width with side padding.
 *
 * @displayName Container
 * @status beta
 * @slot - The content.
 */
export class GrantCodesContainer extends Elena(HTMLElement) {
  static tagName = 'grantcodes-container';
  static props: (string | ElenaPropObject)[] = ['width', 'nopad'];

  /**
   * Maximum width: the page width by default, `wide`, `full` (the parent's width), `prose`
   * (a readable line length) or `viewport` (breaks out to the viewport's width).
   * @property
   */
  width: '' | 'wide' | 'full' | 'prose' | 'viewport' = '';

  /**
   * Removes the side padding.
   * @property
   */
  nopad = false;
}
