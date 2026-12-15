import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import type { ChatThreadSummary } from '../../chat/types.js';

/**
 * Past conversations as links; `href` builds each thread's URL. Emits nothing: navigation is the
 * app's.
 *
 * @displayName Chat thread list
 * @status beta
 */
export class GrantCodesChatThreadList extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-thread-list';
  static props: (string | ElenaPropObject)[] = [{ name: 'threads', reflect: false }, 'selected'];

  /**
   * Conversations, newest first.
   * @property
   */
  threads: ChatThreadSummary[] = [];

  /**
   * Id of the open conversation, marked `aria-current="page"`.
   * @property
   */
  selected = '';

  /** Builds a thread's link; defaults to `?thread=<id>`. Set it before `threads`. */
  href: (id: string) => string = (id) => `?thread=${encodeURIComponent(id)}`;

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const threads = Array.isArray(this.threads) ? this.threads : [];
    if (!threads.length) return html`<p>No conversations yet.</p>`;
    const when = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
    return html`<ul>${threads.map(
      (thread) =>
        html`<li><a href="${this.href(thread.id)}" aria-current="${thread.id === this.selected ? 'page' : 'false'}"><span class="title">${thread.title || 'Untitled'}</span><time datetime="${thread.updatedAt}">${when.format(new Date(thread.updatedAt))}</time></a></li>`,
    )}</ul>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'grantcodes-chat-thread-list': GrantCodesChatThreadList;
  }
}
