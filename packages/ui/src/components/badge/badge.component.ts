import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A short status label or count. A single character makes a square, so counts line up.
 *
 * @displayName Badge
 * @status beta
 * @slot - The label, optionally with a leading grantcodes-icon.
 */
export class GrantCodesBadge extends Elena(HTMLElement) {
  static tagName = 'grantcodes-badge';
  static props: (string | ElenaPropObject)[] = ['variant', 'size'];

  /**
   * Colour.
   * @property
   */
  variant: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info' = 'neutral';

  /**
   * Size: `sm` is one step down the type scale.
   * @property
   */
  size: 'sm' | 'md' = 'md';
}
