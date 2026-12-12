import { html, LitElement, nothing, type PropertyValues } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { ChatMessage, ChatState } from '../../chat/types.js';
import { ArrowDown } from '../../icons.js';
import '../button/button.js';
import '../chat-message/chat-message.js';
import type { PartRenderer } from '../chat-message/chat-message.component.js';
import '../icon/icon.js';
import chatThreadStyles from './chat-thread.css' with { type: 'css' };
// Until this component moves to Elena: light-DOM grantcodes-icon styles do not reach its shadow root.
import iconStyles from '../icon/icon.css' with { type: 'css' };
// Until this component moves to Elena: light-DOM grantcodes-button styles do not reach its shadow root.
import buttonStyles from '../button/button.css' with { type: 'css' };

/**
 * The conversation: follows new content only while the reader is near the bottom.
 * @slot empty - Shown while there are no messages.
 * @fires chat-retry - When Retry is pressed after an error or a stop.
 */
export class GrantCodesChatThread extends LitElement {
  static styles = [chatThreadStyles, iconStyles, buttonStyles];

  static properties = {
    messages: { type: Array },
    state: { type: String },
    assistantName: { type: String, attribute: 'assistant-name' },
    renderPart: { attribute: false },
    atLatest: { type: Boolean, state: true },
  };

  /** The conversation, oldest first. */
  declare messages: ChatMessage[];

  /** The controller state; `error` and `stopped` show Retry. */
  declare state: ChatState;

  /** Accessible name of assistant replies. */
  declare assistantName: string;

  /** Custom rendering for parts, e.g. `data` parts. */
  declare renderPart: PartRenderer | undefined;

  declare atLatest: boolean;

  private lastScrollTop = 0;

  /**
   * Messages finish laying out after this element updates (Markdown renders in child elements),
   * and a thread inside a closed popover has no height at all. Following size changes instead of
   * updates keeps the view at the bottom in both cases. Created on first update, so SSR never
   * needs `ResizeObserver`.
   */
  private resize: ResizeObserver | undefined;

  constructor() {
    super();
    this.messages = [];
    this.state = 'idle';
    this.assistantName = 'Assistant';
    this.atLatest = true;
  }

  protected firstUpdated(): void {
    this.observe();
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (this.hasUpdated) this.observe();
  }

  disconnectedCallback(): void {
    this.resize?.disconnect();
    super.disconnectedCallback();
  }

  private observe(): void {
    this.resize ??= new ResizeObserver(() => {
      if (this.atLatest) this.scrollToLatest();
    });
    for (const element of this.renderRoot.querySelectorAll('.thread, .items')) {
      this.resize.observe(element);
    }
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    // Your own new message always brings the conversation back to the bottom.
    const before = changed.get('messages') as ChatMessage[] | undefined;
    if (
      before &&
      this.messages.length > before.length &&
      this.messages.some((message, index) => index >= before.length && message.role === 'user')
    ) {
      this.atLatest = true;
    }
  }

  protected updated(): void {
    if (this.atLatest) this.scrollToLatest();
  }

  /**
   * Only scrolling *up* leaves the bottom. Content growing after our own scroll also makes the
   * distance to the bottom large, but must not stop the view following the reply.
   */
  private handleScroll(event: Event): void {
    const element = event.currentTarget as HTMLElement;
    if (element.scrollHeight - element.scrollTop - element.clientHeight < 80) this.atLatest = true;
    else if (element.scrollTop < this.lastScrollTop) this.atLatest = false;
    this.lastScrollTop = element.scrollTop;
  }

  private scrollToLatest(): void {
    const element = this.renderRoot.querySelector<HTMLElement>('.thread');
    if (element) element.scrollTop = element.scrollHeight;
  }

  private retry(): void {
    this.dispatchEvent(new CustomEvent('chat-retry', { bubbles: true, composed: true }));
  }

  render() {
    const canRetry =
      (this.state === 'error' || this.state === 'stopped') &&
      this.messages.some((message) => message.role === 'user');
    return html`<section class="thread" aria-label="Conversation" @scroll=${this.handleScroll}><div class="items">
      ${
        this.messages.length === 0
          ? html`<div class="empty"><slot name="empty"></slot></div>`
          : this.messages.map(
              (message) =>
                html`<grantcodes-chat-message .message=${message} .renderPart=${this.renderPart} assistant-name=${this.assistantName}></grantcodes-chat-message>`,
            )
      }
      ${canRetry ? html`<grantcodes-button class="retry" @click=${this.retry}>Retry</grantcodes-button>` : nothing}
    </div></section>
    ${
      this.atLatest
        ? nothing
        : html`<grantcodes-button class="latest" variant="outline" color="neutral" size="sm" @click=${this.scrollToLatest}><grantcodes-icon aria-hidden="true">${unsafeSVG(ArrowDown)}</grantcodes-icon><span class="sr-only">Jump to latest</span></grantcodes-button>`
    }`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'grantcodes-chat-thread': GrantCodesChatThread;
  }
}
