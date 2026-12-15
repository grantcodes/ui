import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import type { GrantCodesChatMarkdown } from '../chat-markdown/chat-markdown.component.js';
import '../chat-markdown/chat-markdown.js';

/**
 * The agent's reasoning, as Markdown in `text`: collapsed (with a shimmering "Thinking…" while it
 * streams) until opened.
 *
 * @displayName Chat reasoning
 * @status beta
 */
export class GrantCodesChatReasoning extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-reasoning';
  static props: (string | ElenaPropObject)[] = ['streaming'];

  /**
   * Whether the reasoning is still arriving; the summary reads "Thinking…".
   * @property
   */
  streaming = false;

  updated() {
    super.updated();
    const markdown = this.querySelector<GrantCodesChatMarkdown>('grantcodes-chat-markdown');
    if (!markdown) return;
    markdown.text = this.text ?? '';
    markdown.streaming = this.streaming;
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  // Flat, so updates patch the summary in place and an opened <details> stays open while it streams.
  render() {
    return html`<details><summary><span class="${this.streaming ? 'shimmer' : ''}">${this.streaming ? 'Thinking…' : 'Reasoning'}</span></summary><grantcodes-chat-markdown></grantcodes-chat-markdown></details>`;
  }
}
