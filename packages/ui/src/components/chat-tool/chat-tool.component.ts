import { html, LitElement, nothing } from 'lit';
import type { ChatPart, JsonValue } from '../../chat/types.js';
import chatToolStyles from './chat-tool.css' with { type: 'css' };

type ToolPart = Extract<ChatPart, { type: 'tool' }>;

const STATE_LABELS: Record<ToolPart['state'], string> = {
  running: 'Running',
  complete: 'Done',
  error: 'Failed',
  'approval-requested': 'Needs approval',
  denied: 'Denied',
};

const show = (value: JsonValue | undefined) =>
  typeof value === 'string' ? value : JSON.stringify(value, null, 2);

/** A compact chip for one tool call; input and output expand on demand. Chips sit in a wrapping row. */
export class GrantCodesChatTool extends LitElement {
  static styles = [chatToolStyles];

  static properties = { tool: { type: Object } };

  /** The tool part to show. Not `part`: that name is HTMLElement's `part` attribute. */
  declare tool: ToolPart | null;

  constructor() {
    super();
    this.tool = null;
  }

  render() {
    const part = this.tool;
    if (!part) return nothing;
    const detail = [
      part.input === undefined ? '' : show(part.input),
      part.output === undefined ? '' : show(part.output),
      part.errorText ?? '',
    ].filter(Boolean);
    const name = part.label || part.toolName;
    const head = html`<span class="dot dot--${part.state}" role="img" aria-label=${STATE_LABELS[part.state]}></span><span class="label" title=${name}>${name}</span>`;
    if (!detail.length) return html`<div class="tool"><div class="head">${head}</div></div>`;
    return html`<details class="tool"><summary>${head}</summary>${detail.map((text) => html`<pre>${text}</pre>`)}</details>`;
  }
}
