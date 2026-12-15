import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import type { ChatPart, JsonValue } from '../../chat/types.js';

export type ToolPart = Extract<ChatPart, { type: 'tool' }>;

const STATE_LABELS: Record<ToolPart['state'], string> = {
  running: 'Running',
  complete: 'Done',
  error: 'Failed',
  'approval-requested': 'Needs approval',
  denied: 'Denied',
};

const show = (value: JsonValue | undefined) =>
  value === undefined ? '' : typeof value === 'string' ? value : JSON.stringify(value, null, 2);

/**
 * A compact chip for one tool call; input and output expand on demand. Chips sit in a wrapping
 * row.
 *
 * @displayName Chat tool
 * @status beta
 */
export class GrantCodesChatTool extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-tool';
  static props: (string | ElenaPropObject)[] = [{ name: 'tool', reflect: false }];

  /**
   * The tool part to show. Not `part`: that name is HTMLElement's `part` attribute.
   * @property
   */
  tool: ToolPart | null = null;

  updated() {
    super.updated();
    this.hidden = !this.tool;
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  // Two flat templates: once there is detail, updates patch it in place and an open chip stays open.
  render() {
    const part = this.tool;
    const state = part?.state ?? 'running';
    const name = part ? part.label || part.toolName : '';
    const input = show(part?.input);
    const output = show(part?.output);
    const error = part?.errorText ?? '';
    if (!input && !output && !error) {
      return html`<div class="tool"><div class="head"><span class="${`dot dot--${state}`}" role="img" aria-label="${STATE_LABELS[state]}"></span><span class="label" title="${name}">${name}</span></div></div>`;
    }
    return html`<details class="tool"><summary><span class="${`dot dot--${state}`}" role="img" aria-label="${STATE_LABELS[state]}"></span><span class="label" title="${name}">${name}</span></summary><pre>${input}</pre><pre>${output}</pre><pre>${error}</pre></details>`;
  }
}
