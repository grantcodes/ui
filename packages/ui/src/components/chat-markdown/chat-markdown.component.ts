import { type ElenaPropObject, html, unsafeHTML } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { StreamingMarkdown } from './markdown.js';

/**
 * Sanitised Markdown that renders cleanly while it streams in, with a caret at the end while
 * streaming. The source is the element's `text`.
 *
 * ```html
 * <grantcodes-chat-markdown>**Hello** there</grantcodes-chat-markdown>
 * ```
 *
 * @displayName Chat markdown
 * @status beta
 */
export class GrantCodesChatMarkdown extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-markdown';
  static props: (string | ElenaPropObject)[] = ['streaming'];

  /**
   * Whether more text is still arriving: the last block is repaired and shows a caret.
   * @property
   */
  streaming = false;

  /** @internal */
  _renderer = new StreamingMarkdown();

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const blocks = this._renderer.render(this.text ?? '', this.streaming);
    const last = blocks.length - 1;
    return html`${blocks.map(
      (block, index) =>
        html`<div class="${this.streaming && index === last ? 'block streaming' : 'block'}">${unsafeHTML(block)}</div>`,
    )}`;
  }
}
