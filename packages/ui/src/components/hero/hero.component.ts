import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A page-opening section. The consumer writes the heading, text and actions as children; an
 * optional `slot="media"` element sits beside them on wide screens, and a `slot="background"`
 * element (such as grantcodes-shape) fills the area behind.
 *
 * ```html
 * <grantcodes-hero size="lg">
 *   <grantcodes-shape slot="background"></grantcodes-shape>
 *   <h1>Build something great</h1>
 *   <p>A personal component library.</p>
 *   <grantcodes-button><a href="/docs">Get started</a></grantcodes-button>
 *   <img slot="media" src="/screenshot.png" alt="" />
 * </grantcodes-hero>
 * ```
 *
 * @displayName Hero
 * @status beta
 * @slot - Heading, text and actions, stacked.
 * @slot media - An image, video or grantcodes-blob shown beside the text on wide screens.
 * @slot background - Decorative content behind everything else.
 */
export class GrantCodesHero extends Elena(HTMLElement) {
  static tagName = 'grantcodes-hero';
  static props: (string | ElenaPropObject)[] = ['size', 'align', 'variant'];

  /**
   * Minimum height and vertical padding.
   * @property
   */
  size: 'sm' | 'md' | 'lg' = 'md';

  /**
   * Alignment of the text and actions.
   * @property
   */
  align: 'start' | 'center' = 'start';

  /**
   * Surface: a flat brand colour, or the plain page background.
   * @property
   */
  variant: 'brand' | 'plain' = 'brand';
}
