import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A content surface. Mark a header and footer with `slot="header"` and `slot="footer"`; they
 * run edge to edge with dividers, and everything else is padded content. A card inside a link
 * lifts on hover.
 *
 * @displayName Card
 * @status beta
 * @slot - The content.
 * @slot header - Title or media, above the content.
 * @slot footer - Actions, below the content.
 * @cssprop [--g-card-padding=var(--g-spacing-md)] - Content padding; full-bleed content can cancel it.
 */
export class GrantCodesCard extends Elena(HTMLElement) {
  static tagName = 'grantcodes-card';
  static props: (string | ElenaPropObject)[] = ['flat'];

  /**
   * Drops the background, border and radius so the card sits flush on a surface that already
   * frames it.
   * @property
   */
  flat = false;
}
