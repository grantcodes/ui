import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Lays out images as a grid or a scrolling filmstrip. Write each image as a `<figure>`, or a
 * plain `<img>`, `<video>` or `<audio>`. Wrap an image in a link to its full size; without JS
 * the link opens it.
 *
 * ```html
 * <grantcodes-gallery>
 *   <figure>
 *     <a href="/photos/beach.jpg"><img src="/photos/beach-thumb.jpg" alt="Beach at dusk" /></a>
 *     <figcaption>Beach at dusk</figcaption>
 *   </figure>
 *   <dialog slot="lightbox" closedby="any"><img alt="" /></dialog>
 * </grantcodes-gallery>
 * ```
 *
 * With a `slot="lightbox"` dialog, clicking a linked image shows it there instead: the dialog's
 * `<img>` gets the link's `href` and the image's `alt`, and a `<figcaption>` in the dialog gets
 * the figure's caption. Inside a card the gallery runs edge to edge.
 *
 * @displayName Gallery
 * @status beta
 * @slot - `<figure>`s or plain `<img>`, `<video>` and `<audio>` elements.
 * @slot lightbox - Optional `<dialog>` holding an `<img>` (and `<figcaption>`) for full-size images.
 * @cssprop [--g-gallery-columns=3] - Columns in the grid.
 * @cssprop [--g-gallery-gap=0] - Space between images.
 * @cssprop [--g-gallery-height=240px] - Height of the filmstrip.
 */
export class GrantCodesGallery extends Elena(HTMLElement) {
  static tagName = 'grantcodes-gallery';
  static props: (string | ElenaPropObject)[] = ['variant'];

  /**
   * Layout: `default` (grid) or `filmstrip` (one scrolling row at a fixed height).
   * @property
   * @type {'default' | 'filmstrip'}
   */
  variant: 'default' | 'filmstrip' = 'default';

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  /** The lightbox dialog, if there is one. */
  get lightbox(): HTMLDialogElement | null {
    return this.querySelector(':scope > dialog[slot="lightbox"]');
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._onClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
  }

  updated() {
    super.updated();
    // Only the filmstrip scrolls, so only it becomes a named, focusable region.
    const scrollable = this.variant === 'filmstrip';
    if (this._internals) {
      this._internals.role = scrollable ? 'region' : null;
      this._internals.ariaLabel = scrollable ? 'Gallery' : null;
    }
    if (scrollable && !this.hasAttribute('tabindex')) this.tabIndex = 0;
    else if (!scrollable && this.getAttribute('tabindex') === '0') this.removeAttribute('tabindex');
  }

  /** @internal Shows a linked image in the lightbox. */
  _onClick = (event: MouseEvent) => {
    const lightbox = this.lightbox;
    if (!lightbox || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element) || lightbox.contains(event.target)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link || !this.contains(link)) return;
    const image = lightbox.querySelector('img');
    if (!image) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img')?.alt ?? '';
    const caption = lightbox.querySelector('figcaption');
    if (caption) caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent ?? '';
    lightbox.showModal();
  };
}
