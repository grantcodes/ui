import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { generateId } from '../../lib/generate-id.js';
import '../button/button.js';

/**
 * The message field with Send and, while a reply is busy, Stop. Enter sends; Shift+Enter adds a
 * newline; IME composition is left alone.
 *
 * @displayName Chat composer
 * @status beta
 * @event chat-submit - When a non-empty message is sent; `detail.content` is the text.
 * @event chat-stop - When Stop is pressed.
 */
export class GrantCodesChatComposer extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-composer';
  static props: (string | ElenaPropObject)[] = ['busy', 'placeholder'];

  /**
   * Whether a reply is in progress: Send is disabled and Stop is shown.
   * @property
   */
  busy = false;

  /**
   * Placeholder and accessible name of the field.
   * @property
   */
  placeholder = 'Message…';

  /** @internal */
  _id = generateId('chat-draft');

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('submit', this._onSubmit);
    this.addEventListener('keydown', this._onKeydown);
    this.addEventListener('click', this._onClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('submit', this._onSubmit);
    this.removeEventListener('keydown', this._onKeydown);
    this.removeEventListener('click', this._onClick);
  }

  updated() {
    super.updated();
    const send = this.querySelector<HTMLButtonElement>('.send > button');
    const stop = this.querySelector<HTMLElement>('.stop');
    if (send) send.disabled = this.busy;
    if (stop) stop.hidden = !this.busy;
  }

  /** @internal */
  _onSubmit = (event: Event) => {
    event.preventDefault();
    const textarea = this.querySelector('textarea');
    const content = textarea?.value ?? '';
    if (!content.trim() || this.busy) return;
    this.dispatchEvent(new CustomEvent('chat-submit', { detail: { content }, bubbles: true, composed: true }));
    if (textarea) textarea.value = '';
  };

  /** @internal */
  _onKeydown = (event: KeyboardEvent) => {
    if (!(event.target instanceof Element) || event.target.localName !== 'textarea') return;
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      this.querySelector('form')?.requestSubmit();
    }
  };

  /** @internal */
  _onClick = (event: Event) => {
    if (event.target instanceof Element && event.target.closest('.stop')) {
      this.dispatchEvent(new CustomEvent('chat-stop', { bubbles: true, composed: true }));
    }
  };

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  // Flat, so updates never touch the draft in the textarea.
  render() {
    return html`<form><label class="sr-only" for="${this._id}">${this.placeholder}</label><textarea id="${this._id}" placeholder="${this.placeholder}"></textarea><div class="actions"><grantcodes-button class="send"><button type="submit">Send</button></grantcodes-button><grantcodes-button class="stop" variant="outline" color="neutral"><button type="button">Stop</button></grantcodes-button></div></form>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'grantcodes-chat-composer': GrantCodesChatComposer;
  }
}
