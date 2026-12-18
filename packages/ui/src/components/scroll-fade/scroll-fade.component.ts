import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A scroll container that fades its edges while there is more content beyond them. The fade
 * clears at each end, and there is none when the content fits. CSS only: without scroll-driven
 * animations, it scrolls without a fade.
 *
 * The host is the scroller, so give it a size (`max-block-size`, or a row's layout for `axis="x"`).
 * The mask also fades the host's own border, so put a border that should stay whole on a wrapper.
 * If the content has nothing focusable, add `tabindex="0"`, `role="region"` and an `aria-label`
 * so keyboard users can scroll it.
 *
 * @displayName Scroll Fade
 * @status alpha
 * @slot - The content to scroll.
 * @cssprop [--g-scroll-fade-size=var(--g-spacing-lg)] - Length of each fade, and the scroll distance over which it grows in.
 */
export class GrantCodesScrollFade extends Elena(HTMLElement) {
  static tagName = 'grantcodes-scroll-fade';
  static props: (string | ElenaPropObject)[] = ['axis'];

  /**
   * Scroll direction: `y` (the block axis) or `x` (the inline axis, following `dir`).
   * @property
   */
  axis: 'y' | 'x' = 'y';
}
