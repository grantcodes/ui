import { type ElenaPropObject, html, unsafeHTML } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import type { ChatMessage, ChatState } from '../../chat/types.js';
import { ArrowDown } from '../../icons.js';
import { syncChildren } from '../../lib/sync-children.js';
import type { GrantCodesChatMessage, PartRenderer } from '../chat-message/chat-message.component.js';
import '../button/button.js';
import '../icon/icon.js';
import '../chat-message/chat-message.js';
import '../scroll-fade/scroll-fade.js';

// One raw value for every render: a fresh unsafeHTML() makes patch() morph .items and drop the messages.
const JUMP_ICON = unsafeHTML(ArrowDown);

/**
 * The conversation: follows new content only while the reader is near the bottom.
 *
 * @displayName Chat thread
 * @status beta
 * @event chat-retry - When Retry is pressed after an error or a stop.
 */
export class GrantCodesChatThread extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-thread';
  static props: (string | ElenaPropObject)[] = [{ name: 'messages', reflect: false }, 'state', 'assistant', 'empty'];

  /**
   * The conversation, oldest first.
   * @property
   */
  messages: ChatMessage[] = [];

  /**
   * The controller state; `error` and `stopped` show Retry.
   * @property
   */
  state: ChatState = 'idle';

  /**
   * Accessible name of assistant replies.
   * @property
   */
  assistant = 'Assistant';

  /**
   * Shown while there are no messages.
   * @property
   */
  empty = '';

  /** Custom rendering for parts, e.g. `data` parts. Set it before `messages`. */
  renderPart: PartRenderer | undefined;

  /** @internal Whether the view follows new content. */
  _atLatest = true;

  /** @internal */
  _lastScrollTop = 0;

  /** @internal Message count at the last update, to spot your own new message. */
  _count = 0;

  /** @internal */
  _messages = new Map<string, Node>();

  /**
   * @internal Messages finish laying out after this element updates (Markdown renders in child
   * elements), and a thread inside a closed popover has no height at all. Following size changes
   * instead of updates keeps the view at the bottom in both cases.
   */
  _resize: ResizeObserver | undefined;

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._onClick);
    this._observe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
    this._resize?.disconnect();
  }

  /** @internal */
  get _scroller() {
    return this.querySelector<HTMLElement>(':scope > .thread');
  }

  /** @internal */
  _observe() {
    const scroller = this._scroller;
    if (!scroller || typeof ResizeObserver === 'undefined') return;
    this._resize ??= new ResizeObserver(() => {
      if (this._atLatest) this.scrollToLatest();
    });
    this._resize.observe(scroller);
    const items = scroller.querySelector(':scope > .items');
    if (items) this._resize.observe(items);
    scroller.addEventListener('scroll', this._onScroll);
  }

  updated() {
    super.updated();
    const messages = Array.isArray(this.messages) ? this.messages : [];
    // Your own new message always brings the conversation back to the bottom.
    if (messages.slice(this._count).some((message) => message.role === 'user')) this._atLatest = true;
    this._count = messages.length;

    const items = this.querySelector(':scope > .thread > .items');
    const empty = items?.querySelector<HTMLElement>(':scope > .empty');
    const retry = items?.querySelector<HTMLElement>(':scope > .retry');
    if (!items || !empty || !retry) return;
    empty.hidden = messages.length > 0 || !this.empty;
    retry.hidden = !((this.state === 'error' || this.state === 'stopped') && messages.some((m) => m.role === 'user'));
    syncChildren(
      items,
      this._messages,
      messages.map((message) => ({
        key: message.id,
        create: () => document.createElement('grantcodes-chat-message'),
        update: (node) => {
          const element = node as GrantCodesChatMessage;
          element.renderPart = this.renderPart;
          element.assistant = this.assistant;
          element.message = message;
        },
      })),
      retry,
    );
    this._showLatest();
    if (this._atLatest) this.scrollToLatest();
  }

  /** @internal */
  _showLatest() {
    const latest = this.querySelector<HTMLElement>(':scope > .latest');
    if (latest) latest.hidden = this._atLatest;
  }

  /**
   * @internal Only scrolling *up* leaves the bottom. Content growing after our own scroll also
   * makes the distance to the bottom large, but must not stop the view following the reply.
   */
  _onScroll = (event: Event) => {
    const element = event.currentTarget as HTMLElement;
    if (element.scrollHeight - element.scrollTop - element.clientHeight < 80) this._atLatest = true;
    else if (element.scrollTop < this._lastScrollTop) this._atLatest = false;
    this._lastScrollTop = element.scrollTop;
    this._showLatest();
  };

  /** @internal */
  _onClick = (event: Event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('.retry')) {
      this.dispatchEvent(new CustomEvent('chat-retry', { bubbles: true, composed: true }));
    } else if (event.target.closest('.latest')) {
      this._atLatest = true;
      this.scrollToLatest();
      this._showLatest();
    }
  };

  /** Scrolls to the newest message. */
  scrollToLatest() {
    const scroller = this._scroller;
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  // Flat: messages are kept in .items by updated(), so a streaming reply never resets them.
  render() {
    return html`<grantcodes-scroll-fade class="thread" role="region" aria-label="Conversation"><div class="items"><div class="empty">${this.empty}</div><grantcodes-button class="retry"><button type="button">Retry</button></grantcodes-button></div></grantcodes-scroll-fade><grantcodes-button class="latest" variant="outline" color="neutral" size="sm"><button type="button"><grantcodes-icon role="img" aria-label="Jump to latest">${JUMP_ICON}</grantcodes-icon></button></grantcodes-button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'grantcodes-chat-thread': GrantCodesChatThread;
  }
}
