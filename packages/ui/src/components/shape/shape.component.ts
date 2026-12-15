import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { type TopographyCorner, topographyPaths } from '../../lib/topography.js';

/**
 * Decorative topography behind content: nested contour rings radiating from a corner, filled or
 * outlined per theme, and different on every page load unless `seed` is set. It fills its nearest
 * positioned ancestor behind the content, so place it inside an element with
 * `position: relative` and `isolation: isolate`, or in Hero's `background` slot.
 *
 * @displayName Shape
 * @status beta
 */
export class GrantCodesShape extends Elena(HTMLElement) {
  static tagName = 'grantcodes-shape';
  static props: (string | ElenaPropObject)[] = ['corner', 'seed', 'animated'];

  /**
   * Corner the rings radiate from.
   * @property
   */
  corner: TopographyCorner = 'top-right';

  /**
   * Fixed seed for the same rings on every load, for example in screenshots or server-rendered
   * pages. Unset (-1), the rings are generated in the browser and change on each load.
   * @property
   */
  seed = -1;

  /**
   * Slowly stretches each ring out of step with its neighbours, so the contours drift. Off under
   * reduced motion.
   * @property
   */
  animated = false;

  /** @internal Set on connect: a random seed on the server would not match the browser's. */
  _random: number | undefined;

  connectedCallback() {
    this._random ??= Math.floor(Math.random() * 2 ** 32);
    super.connectedCallback();
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const seed = this.seed >= 0 ? this.seed : this._random;
    if (seed === undefined) return html``;
    const { paths, transform } = topographyPaths(seed);
    const [y, x] = this.corner.split('-');
    // One SVG per ring, cropped to the ring, so each animates as its own small compositor layer.
    return html`${paths.map(
      ({ fill, line, extent }) => html`
        <svg
          viewBox="${x === 'right' ? 100 - extent : 0} ${y === 'bottom' ? 100 - extent : 0} ${extent} ${extent}"
          style="--_extent: ${extent / 100}"
          aria-hidden="true"
          focusable="false"
        >
          <g transform="${transform(this.corner)}"><path class="fill" d="${fill}"></path><path class="line" d="${line}"></path></g>
        </svg>
      `,
    )}`;
  }
}
