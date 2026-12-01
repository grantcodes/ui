import { html, LitElement } from 'lit';
import '../chat-markdown/chat-markdown.js';
import chatReasoningStyles from './chat-reasoning.css' with { type: 'css' };

/** The agent's reasoning: collapsed (with a shimmering "Thinking…" while it streams) until opened. */
export class GrantCodesChatReasoning extends LitElement {
  static styles = [chatReasoningStyles];

  static properties = { text: { type: String }, streaming: { type: Boolean } };

  /** Reasoning text, as Markdown. */
  declare text: string;

  /** Whether the reasoning is still arriving; the summary reads "Thinking…". */
  declare streaming: boolean;

  constructor() {
    super();
    this.text = '';
    this.streaming = false;
  }

  render() {
    return html`<details>
      <summary>${this.streaming ? html`<span class="shimmer">Thinking…</span>` : 'Reasoning'}</summary>
      <grantcodes-chat-markdown .text=${this.text} ?streaming=${this.streaming}></grantcodes-chat-markdown>
    </details>`;
  }
}
