import { html, LitElement, nothing, type TemplateResult } from 'lit';
import { type Activity, groupActivity } from '../../chat/activity.js';
import { type ChatMessage, type ChatPart, messageText } from '../../chat/types.js';
import '../chat-markdown/chat-markdown.js';
import '../chat-reasoning/chat-reasoning.js';
import '../chat-tool/chat-tool.js';
import chatMessageStyles from './chat-message.css' with { type: 'css' };

/** Optional override for one part; return `undefined` to use the default rendering. */
export type PartRenderer = (part: ChatPart, message: ChatMessage) => TemplateResult | undefined;

const STOPPED: Record<string, string> = {
  cancelled: 'Stopped',
  length: 'Cut off: the reply was too long',
  other: 'The reply ended early',
};

function statusNote(status: ChatMessage['status']): string {
  if (status.type !== 'incomplete') return '';
  if (status.reason === 'error') return status.error || 'The reply failed';
  return STOPPED[status.reason];
}

/**
 * One chat message. Assistant replies render Markdown, a collapsed activity block for reasoning
 * and tool calls, and a status note when the reply did not finish.
 * @cssproperty [--g-chat-message-assistant-background=var(--g-color-background-subtle)] - Background of assistant replies.
 */
export class GrantCodesChatMessage extends LitElement {
  static styles = [chatMessageStyles];

  static properties = {
    message: { type: Object },
    assistantName: { type: String, attribute: 'assistant-name' },
    renderPart: { attribute: false },
  };

  /** The message to render. */
  declare message: ChatMessage | null;

  /** Accessible name of assistant replies. */
  declare assistantName: string;

  /** Custom rendering for parts, e.g. `data` parts. */
  declare renderPart: PartRenderer | undefined;

  constructor() {
    super();
    this.message = null;
    this.assistantName = 'Assistant';
  }

  protected updated(): void {
    this.dataset.role = this.message?.role ?? '';
  }

  private renderOne(part: ChatPart, message: ChatMessage): TemplateResult | typeof nothing {
    const custom = this.renderPart?.(part, message);
    if (custom) return custom;
    switch (part.type) {
      case 'text':
        return html`<grantcodes-chat-markdown .text=${part.text} ?streaming=${Boolean(part.streaming)}></grantcodes-chat-markdown>`;
      case 'reasoning':
        return html`<grantcodes-chat-reasoning .text=${part.text} ?streaming=${Boolean(part.streaming)}></grantcodes-chat-reasoning>`;
      case 'tool':
        return html`<grantcodes-chat-tool .tool=${part}></grantcodes-chat-tool>`;
      case 'file':
        return html`<a href=${part.url} rel="noopener" target="_blank">${part.filename || part.url}</a>`;
      case 'source':
        return html`<a href=${part.url} rel="noopener" target="_blank">${part.title || part.url}</a>`;
      default:
        return nothing;
    }
  }

  /** One Reasoning block (its passages joined) and one row of tool chips. */
  private renderActivity(activity: Activity, message: ChatMessage): TemplateResult {
    const text = activity.reasoning
      .map((part) => part.text.trim())
      .filter(Boolean)
      .join('\n\n');
    const streaming = activity.reasoning.some((part) => part.streaming);
    return html`<div class="activity">
      ${activity.reasoning.length ? html`<grantcodes-chat-reasoning .text=${text} ?streaming=${streaming}></grantcodes-chat-reasoning>` : nothing}
      ${activity.tools.length ? html`<div class="tools">${activity.tools.map((part) => this.renderOne(part, message))}</div>` : nothing}
    </div>`;
  }

  render() {
    const message = this.message;
    if (!message) return nothing;
    const author = message.role === 'user' ? 'You' : this.assistantName;
    if (message.role === 'user') {
      return html`<article aria-label=${author}><span class="author">${author}</span>${messageText(message)}</article>`;
    }
    const { status } = message;
    const waiting = status.type === 'running' && message.parts.length === 0;
    const note = statusNote(status);
    return html`<article aria-label=${author} aria-busy=${status.type === 'running' ? 'true' : 'false'}>
      <span class="author">${author}</span>
      ${waiting ? html`<div class="typing" role="img" aria-label="${author} is replying"><span></span><span></span><span></span></div>` : nothing}
      ${groupActivity(message.parts, (part) => Boolean(this.renderPart?.(part, message))).map(
        (group) =>
          'kind' in group ? this.renderActivity(group, message) : this.renderOne(group, message),
      )}
      ${note ? html`<p class="state">${note}</p>` : nothing}
    </article>`;
  }
}
