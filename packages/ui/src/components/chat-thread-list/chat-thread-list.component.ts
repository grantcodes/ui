import { html, LitElement, nothing } from 'lit';
import type { ChatThreadSummary } from '../../chat/types.js';
import chatThreadListStyles from './chat-thread-list.css' with { type: 'css' };

/** Past conversations as links; `href` builds each thread's URL. Emits nothing: navigation is the app's. */
export class GrantCodesChatThreadList extends LitElement {
  static styles = [chatThreadListStyles];

  static properties = {
    threads: { type: Array },
    selected: { type: String },
    href: { attribute: false },
  };

  /** Conversations, newest first. */
  declare threads: ChatThreadSummary[];

  /** Id of the open conversation, marked `aria-current="page"`. */
  declare selected: string;

  /** Builds a thread's link; defaults to `?thread=<id>`. */
  declare href: (id: string) => string;

  constructor() {
    super();
    this.threads = [];
    this.selected = '';
    this.href = (id) => `?thread=${encodeURIComponent(id)}`;
  }

  render() {
    if (!this.threads.length) return html`<p>No conversations yet.</p>`;
    const when = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
    return html`<ul>${this.threads.map(
      (thread) => html`<li>
      <a href=${this.href(thread.id)} aria-current=${thread.id === this.selected ? 'page' : nothing}>
        <span class="title">${thread.title || 'Untitled'}</span>
        <time datetime=${thread.updatedAt}>${when.format(new Date(thread.updatedAt))}</time>
      </a>
    </li>`,
    )}</ul>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'grantcodes-chat-thread-list': GrantCodesChatThreadList;
  }
}
