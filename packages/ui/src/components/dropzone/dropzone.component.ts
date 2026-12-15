import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A large drop target around a native file input you write, plus any label text. With
 * `fullscreen`, dragging files anywhere over the page grows it to fill the viewport.
 *
 * ```html
 * <grantcodes-dropzone>
 *   <input type="file" name="attachment" aria-label="Attachment" />
 *   <p>Drop a file or click to choose one</p>
 * </grantcodes-dropzone>
 * ```
 *
 * @displayName Dropzone
 * @status beta
 * @slot - A file input and its visible prompt.
 */
export class GrantCodesDropzone extends Elena(HTMLElement) {
  static tagName = 'grantcodes-dropzone';
  static props: (string | ElenaPropObject)[] = ['fullscreen'];

  /**
   * Fills the viewport while files are dragged over the page.
   * @property
   */
  fullscreen = false;

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  /** @internal */
  _depth = 0;

  /** @internal */
  _timeout: ReturnType<typeof setTimeout> | undefined;

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('dragenter', this._enter);
    document.addEventListener('dragleave', this._leave);
    document.addEventListener('dragend', this._end);
    document.addEventListener('drop', this._end);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('dragenter', this._enter);
    document.removeEventListener('dragleave', this._leave);
    document.removeEventListener('dragend', this._end);
    document.removeEventListener('drop', this._end);
    clearTimeout(this._timeout);
  }

  /** @internal */
  _enter = () => {
    if (!this.fullscreen) return;
    this._depth++;
    this._internals?.states.add('dragging');
    // Some drags end outside the window without a dragleave; give up after a quiet spell.
    clearTimeout(this._timeout);
    this._timeout = setTimeout(this._end, 3000);
  };

  /** @internal */
  _leave = () => {
    if (--this._depth <= 0) this._end();
  };

  /** @internal */
  _end = () => {
    this._depth = 0;
    clearTimeout(this._timeout);
    this._internals?.states.delete('dragging');
  };
}
