import { type ElenaPropObject, html, nothing } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

const graphemes = new Intl.Segmenter();

/**
 * A round picture of a person, with their initials underneath as the fallback when there is no
 * image or it fails to load.
 *
 * ```html
 * <grantcodes-avatar name="Ada Lovelace" src="/ada.jpg"></grantcodes-avatar>
 * ```
 *
 * @displayName Avatar
 * @status beta
 */
export class GrantCodesAvatar extends Elena(HTMLElement) {
  static tagName = 'grantcodes-avatar';
  static props: (string | ElenaPropObject)[] = ['src', 'name', 'alt', 'initials', 'size'];

  /**
   * Image URL.
   * @property
   */
  src = '';

  /**
   * The person's full name; gives the initials and the accessible name.
   * @property
   */
  name = '';

  /**
   * Accessible name, when it should differ from `name`.
   * @property
   */
  alt = '';

  /**
   * Initials to show instead of the ones taken from `name`.
   * @property
   */
  initials = '';

  /**
   * @property
   */
  size: 'small' | 'medium' | 'large' = 'medium';

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  /** The initials shown: `initials`, or the first letters of the first two words of `name`. */
  get shownInitials() {
    if (this.initials) return this.initials;
    // Skip words that start with an emoji or symbol, and take whole graphemes (e.g. 'É', not half a flag).
    return this.name
      .split(/\s+/)
      .filter((word) => /^\p{L}/u.test(word))
      .slice(0, 2)
      .map((word) => graphemes.segment(word)[Symbol.iterator]().next().value?.segment ?? '')
      .join('');
  }

  updated() {
    super.updated();
    const label = this.alt || this.name || this.initials;
    if (this._internals) {
      this._internals.role = label ? 'img' : null;
      this._internals.ariaLabel = label || null;
    }
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    // A background image that fails to load paints nothing in every engine (an <img> paints a
    // broken-image icon), so the initials underneath show through without JS.
    const url = this.src.replace(/["\\\n\r\f]/g, (char) => `\\${char.charCodeAt(0).toString(16)} `);
    return html`
      <span class="initials" aria-hidden="true">${this.shownInitials}</span>
      ${this.src ? html`<span class="image" style="background-image: url(&quot;${url}&quot;)"></span>` : nothing}
    `;
  }
}
