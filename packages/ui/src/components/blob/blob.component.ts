import { html, LitElement } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { blobPath } from '../../lib/topography.js';
import blobStyles from './blob.css' with { type: 'css' };

/**
 * Crops slotted media to an organic blob, a different one on every page load unless `seed` is set.
 * Server-rendered and unhydrated blobs fall back to one fixed blob shape.
 *
 * @slot - An image, picture or video. Give it alt text when it carries meaning.
 */
export class GrantCodesBlob extends LitElement {
  declare animated: boolean;
  declare seed: number | undefined;
  declare _seed: number | undefined;

  static styles = [blobStyles];

  static properties = {
    /**
     * Fixed seed for the same blob on every load, for example in screenshots or server-rendered pages.
     * @type {number}
     */
    seed: { type: Number },
    /**
     * Slowly turns the outline back and forth while the media stays upright, so the crop shifts shape.
     * Off under reduced motion.
     * @type {boolean}
     */
    animated: { type: Boolean, reflect: true },
    _seed: { state: true },
  };

  constructor() {
    super();
    this.animated = false;
  }

  // A random seed on the server would not match the browser's, so unseeded blobs use the fixed fallback
  // until hydration.
  firstUpdated() {
    if (this.seed === undefined) this._seed = Math.floor(Math.random() * 2 ** 32);
  }

  render() {
    const seed = this.seed ?? this._seed;
    const mask =
      seed === undefined
        ? {}
        : {
            '--_blob-mask': `url("data:image/svg+xml,${encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${blobPath(seed)}"/></svg>`,
            )}")`,
          };
    return html`<div class="blob" style=${styleMap(mask)}><slot></slot></div>`;
  }
}
