import { html, LitElement, svg } from 'lit';
import { type TopographyCorner, topographyPaths } from '../../lib/topography.js';
import shapeStyles from './shape.css' with { type: 'css' };

/**
 * Decorative topography behind content: nested contour rings radiating from a corner, filled or outlined
 * per theme, and different on every page load unless `seed` is set. It fills its nearest positioned
 * ancestor behind the content, so place it inside an element with `position: relative` and
 * `isolation: isolate`, or in Hero's `background` slot.
 */
export class GrantCodesShape extends LitElement {
  declare animated: boolean;
  declare corner: TopographyCorner;
  declare seed: number | undefined;
  declare _seed: number | undefined;

  static styles = [shapeStyles];

  static properties = {
    /**
     * Corner the rings radiate from.
     * @type {'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'}
     */
    corner: { type: String, reflect: true },
    /**
     * Fixed seed for the same rings on every load, for example in screenshots or server-rendered pages.
     * Without it the rings are generated in the browser and change on each load.
     * @type {number}
     */
    seed: { type: Number },
    /**
     * Slowly stretches each ring out of step with its neighbours, so the contours drift. Off under
     * reduced motion.
     * @type {boolean}
     */
    animated: { type: Boolean, reflect: true },
    _seed: { state: true },
  };

  constructor() {
    super();
    this.corner = 'top-right';
    this.animated = false;
  }

  // A random seed on the server would not match the browser's, so unseeded rings start empty and are
  // drawn after hydration.
  firstUpdated() {
    if (this.seed === undefined) this._seed = Math.floor(Math.random() * 2 ** 32);
  }

  render() {
    const seed = this.seed ?? this._seed;
    if (seed === undefined) return html``;
    const { paths, transform } = topographyPaths(seed);
    const [y, x] = this.corner.split('-');
    // One SVG per ring, cropped to the ring, so each animates as its own small compositor layer.
    return paths.map(
      ({ fill, line, extent }) => html`
				<svg
					viewBox="${x === 'right' ? 100 - extent : 0} ${y === 'bottom' ? 100 - extent : 0} ${extent} ${extent}"
					style="--_extent: ${extent / 100}"
					aria-hidden="true"
					focusable="false"
				>
					<g transform=${transform(this.corner)}>
						${svg`<path class="ring__fill" d=${fill}></path><path class="ring__line" d=${line}></path>`}
					</g>
				</svg>
			`,
    );
  }
}
