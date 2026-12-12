import { html, LitElement } from 'lit';
import focusRingStyles from '../../lib/styles/focus-ring.css' with { type: 'css' };
import '../button/button.js';
import chatComposerStyles from './chat-composer.css' with { type: 'css' };
// Until this component moves to Elena: light-DOM grantcodes-button styles do not reach its shadow root.
import buttonStyles from '../button/button.css' with { type: 'css' };

/**
 * The message field with Send and, while a reply is busy, Stop. Enter sends; Shift+Enter adds a
 * newline; IME composition is left alone.
 * @fires chat-submit - When a non-empty message is sent; `detail.content` is the text.
 * @fires chat-stop - When Stop is pressed.
 */
export class GrantCodesChatComposer extends LitElement {
  // Page-level input styles can't reach into shadow DOM, so the field uses the same public
  // focus ring as grantcodes-button and the --g-form-* tokens.
  static styles = [focusRingStyles, chatComposerStyles, buttonStyles];

  static properties = { busy: { type: Boolean }, placeholder: { type: String } };

  /** Whether a reply is in progress: Send is disabled and Stop is shown. */
  declare busy: boolean;

  /** Placeholder and accessible name of the field. */
  declare placeholder: string;

  constructor() {
    super();
    this.busy = false;
    this.placeholder = 'Message…';
  }

  private handleSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const textarea = this.renderRoot.querySelector('textarea');
    const content = textarea?.value ?? '';
    if (!content.trim() || this.busy) return;
    this.dispatchEvent(
      new CustomEvent('chat-submit', { detail: { content }, bubbles: true, composed: true }),
    );
    if (textarea) textarea.value = '';
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      this.renderRoot.querySelector('form')?.requestSubmit();
    }
  }

  private stop(): void {
    this.dispatchEvent(new CustomEvent('chat-stop', { bubbles: true, composed: true }));
  }

  render() {
    return html`<form @submit=${this.handleSubmit}>
      <label for="chat-draft" class="sr-only">${this.placeholder}</label>
      <textarea id="chat-draft" class="focus-ring" placeholder=${this.placeholder} @keydown=${this.handleKeydown}></textarea>
      <div class="actions">
        <grantcodes-button type="submit" ?disabled=${this.busy}>Send</grantcodes-button>
        ${this.busy ? html`<grantcodes-button type="button" variant="outline" color="neutral" @click=${this.stop}>Stop</grantcodes-button>` : ''}
      </div>
    </form>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'grantcodes-chat-composer': GrantCodesChatComposer;
  }
}
