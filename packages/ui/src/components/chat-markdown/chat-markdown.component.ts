import { html, LitElement } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import chatMarkdownStyles from './chat-markdown.css' with { type: 'css' };
import { StreamingMarkdown } from './markdown.js';

/**
 * Sanitised Markdown that renders cleanly while it streams in, with a caret at the end while
 * streaming. Only the last block re-renders as text arrives.
 */
export class GrantCodesChatMarkdown extends LitElement {
  static styles = [chatMarkdownStyles];

  static properties = { text: { type: String }, streaming: { type: Boolean } };

  /** Markdown source. */
  declare text: string;

  /** Whether more text is still arriving: the last block is repaired and shows a caret. */
  declare streaming: boolean;

  private renderer = new StreamingMarkdown();

  constructor() {
    super();
    this.text = '';
    this.streaming = false;
  }

  render() {
    const blocks = this.renderer.render(this.text, this.streaming);
    return blocks.map(
      (block, index) =>
        html`<div class="block ${this.streaming && index === blocks.length - 1 ? 'streaming' : ''}">${unsafeHTML(block)}</div>`,
    );
  }
}
