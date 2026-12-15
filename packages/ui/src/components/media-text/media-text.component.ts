import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A section pairing media with a heading, text and actions. You write the content; the image
 * or video carries `slot="media"` and sits beside the text on wide screens.
 *
 * ```html
 * <grantcodes-media-text variant="raised">
 *   <img slot="media" src="/space.jpg" alt="Workshop benches" />
 *   <h2>Our space</h2>
 *   <p>Room to build together.</p>
 *   <grantcodes-button><a href="/visit">Visit</a></grantcodes-button>
 * </grantcodes-media-text>
 * ```
 *
 * @displayName Media and text
 * @status beta
 * @slot - Heading, text and actions, stacked.
 * @slot media - An image or video.
 */
export class GrantCodesMediaText extends Elena(HTMLElement) {
  static tagName = 'grantcodes-media-text';
  static props: (string | ElenaPropObject)[] = ['reverse', 'variant'];

  /**
   * Puts the media after the text on wide screens.
   * @property
   */
  reverse = false;

  /**
   * Background surface of the section.
   * @property
   */
  variant: 'page' | 'raised' | 'brand' = 'page';
}
