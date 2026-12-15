import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { blobPath } from '../../lib/topography.js';

/**
 * Crops the media inside it to an organic blob, a different one on every page load unless
 * `seed` is set. Before the script runs it shows one fixed blob shape.
 *
 * @displayName Blob
 * @status beta
 * @slot - An image, picture or video. Give it alt text when it carries meaning.
 */
export class GrantCodesBlob extends Elena(HTMLElement) {
  static tagName = 'grantcodes-blob';
  static props: (string | ElenaPropObject)[] = [{ name: 'seed', reflect: false }, 'animated'];

  /**
   * Fixed seed for the same blob on every load, for example in screenshots. Unset (-1) picks one
   * at random.
   * @property
   */
  seed = -1;

  /**
   * Slowly turns the outline back and forth while the media stays upright, so the crop shifts
   * shape. Off under reduced motion.
   * @property
   */
  animated = false;

  /** @internal */
  _random = Math.floor(Math.random() * 2 ** 32);

  updated() {
    super.updated();
    const seed = this.seed >= 0 ? this.seed : this._random;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${blobPath(seed)}"/></svg>`;
    this.style.setProperty('--_blob-mask', `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
  }
}
