import { Elena, type ElenaPropObject } from '@elenajs/core';

/**
 * Styles the native `<button>` or `<a>` you write inside it, so every native attribute works
 * as written: `type`, `form`, `commandfor`, `popovertarget`, `aria-*`, `href`,
 * `download` and the rest. An icon is a `grantcodes-icon` or `<svg>` child, sized to 1em, and
 * trims the padding on its end; beside bare text it trims both, so wrap the text in a `<span>`.
 * A labelled icon (`aria-label` or `aria-labelledby`) as the only child,
 * `<grantcodes-icon role="img" aria-label="Close">`, names the button and makes it square.
 *
 * ```html
 * <grantcodes-button variant="outline"><button type="submit" form="settings">Save</button></grantcodes-button>
 * <grantcodes-button><a href="/docs">Read the docs</a></grantcodes-button>
 * ```
 *
 * A disabled link is an `<a aria-disabled="true">` with no `href`.
 *
 * @displayName Button
 * @status beta
 * @slot - One `<button>` or `<a>`, holding text and optionally a `grantcodes-icon` or `<svg>` icon.
 */
export class GrantCodesButton extends Elena(HTMLElement) {
  static tagName = 'grantcodes-button';
  static props: (string | ElenaPropObject)[] = ['variant', 'color', 'size', 'block', 'round'];

  /**
   * Fill style.
   * @property
   */
  variant: 'solid' | 'outline' | 'ghost' = 'solid';

  /**
   * Colour. `inherit` follows the surrounding text colour, for coloured surfaces.
   * @property
   */
  color: 'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit' = 'primary';

  /**
   * Size.
   * @property
   */
  size: 'sm' | 'md' | 'lg' = 'md';

  /**
   * Fills the inline size of its container.
   * @property
   */
  block = false;

  /**
   * Fully rounded ends; an icon-only button becomes a circle.
   * @property
   */
  round = false;
}
