import { type ElenaPropObject, html, unsafeHTML } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * A highlighted code sample. The code is the element's text; it shows as plain preformatted
 * text until Shiki loads in the browser.
 *
 * ```html
 * <grantcodes-code-preview language="js">const answer = 42;</grantcodes-code-preview>
 * ```
 *
 * @displayName Code preview
 * @status beta
 */
export class GrantCodesCodePreview extends Elena(HTMLElement) {
  static tagName = 'grantcodes-code-preview';
  static props: (string | ElenaPropObject)[] = ['language', 'theme', 'wrap'];

  /**
   * Shiki language id.
   * @property
   */
  language = 'html';

  /**
   * Shiki theme name (not a design-system theme).
   * @property
   */
  theme = 'aurora-x';

  /**
   * Wraps long lines inside the preview instead of scrolling sideways.
   * @property
   */
  wrap = false;

  /** @internal Shiki's markup for `_key`. */
  _highlighted = '';

  /** @internal The code, language and theme last highlighted. */
  _key = '';

  updated() {
    super.updated();
    const code = (this.text ?? '').trim();
    const key = JSON.stringify([code, this.language, this.theme]);
    if (key === this._key || !code) return;
    this._key = key;
    this._highlighted = '';
    this.highlight(code, key);
  }

  /** @internal */
  async highlight(code: string, key: string) {
    // Shiki is large and only needed in a real browser.
    if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'test') return;
    try {
      const { codeToHtml } = await import('shiki/bundle/web');
      const highlighted = await codeToHtml(code, { lang: this.language, theme: this.theme });
      if (key !== this._key) return;
      this._highlighted = highlighted;
      this.requestUpdate();
    } catch (error) {
      console.warn('Code highlighting failed:', error);
    }
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    if (this._highlighted) return html`${unsafeHTML(this._highlighted)}`;
    return html`<pre><code>${(this.text ?? '').trim()}</code></pre>`;
  }
}
