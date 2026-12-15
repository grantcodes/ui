import { type ElenaPropObject, html, nothing, unsafeHTML } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { CircleAlert, CircleCheck, CircleX, Info, X } from '../../icons.js';
import '../button/button.js';
import '../icon/icon.js';

// A live region created together with its text is often not read, so the text arrives after it.
const ANNOUNCE_DELAY = 100;

const ICONS = { info: Info, success: CircleCheck, warning: CircleAlert, danger: CircleX };

type Variant = keyof typeof ICONS;

/**
 * A transient message, usually created from script and added to a grantcodes-toast-container.
 * It dismisses itself after `duration`; hover or focus holds it open.
 *
 * ```js
 * const toast = document.createElement('grantcodes-toast');
 * toast.heading = 'Saved';
 * toast.text = 'Your changes are live.';
 * document.querySelector('grantcodes-toast-container').append(toast);
 * ```
 *
 * @displayName Toast
 * @status beta
 * @event {CustomEvent<never>} dismiss - Just before the toast removes itself.
 */
export class GrantCodesToast extends Elena(HTMLElement) {
  static tagName = 'grantcodes-toast';
  static props: (string | ElenaPropObject)[] = ['variant', 'heading', 'duration', 'position', 'dismissible'];

  /**
   * Colour and icon. `danger` toasts are announced assertively.
   * @property
   */
  variant: Variant = 'info';

  /**
   * Bold first line.
   * @property
   */
  heading = '';

  /**
   * Milliseconds before it dismisses itself; 0 keeps it until closed.
   * @property
   */
  duration = 5000;

  /**
   * The container position it sits in, so it slides in from the right edge.
   * @property
   */
  position: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' = 'top-right';

  /**
   * Shows a close button.
   * @property
   */
  dismissible = true;

  /** @internal */
  _closing = false;

  /** @internal */
  _announced = false;

  /** @internal */
  _timer: ReturnType<typeof setTimeout> | undefined;

  /** @internal */
  _returnFocus: HTMLElement | null = null;

  focus(options?: FocusOptions) {
    this.querySelector<HTMLElement>('.close button')?.focus(options);
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._onClick);
    this.addEventListener('pointerenter', this._pause);
    this.addEventListener('pointerleave', this._resume);
    this.addEventListener('focusin', this._onFocusIn);
    this.addEventListener('focusout', this._resume);
    setTimeout(() => {
      this._announced = true;
      this.requestUpdate();
    }, ANNOUNCE_DELAY);
    this._start();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._timer);
    this.removeEventListener('click', this._onClick);
    this.removeEventListener('pointerenter', this._pause);
    this.removeEventListener('pointerleave', this._resume);
    this.removeEventListener('focusin', this._onFocusIn);
    this.removeEventListener('focusout', this._resume);
  }

  /** Fades the toast out, collapses its row and removes it. */
  async dismiss() {
    if (this._closing) return;
    this._closing = true;
    this._pause();
    this.requestUpdate();
    await this.updateComplete;
    // Reduced motion sets no transitions, so there is nothing to wait for.
    const animations = this.getAnimations?.({ subtree: true }) ?? [];
    await Promise.allSettled(animations.map((animation) => animation.finished));
    // Removing the focused toast would drop focus to the page; send it back where it came from.
    if (this.contains(document.activeElement) && this._returnFocus?.isConnected) this._returnFocus.focus();
    this.dispatchEvent(new CustomEvent('dismiss', { bubbles: true, composed: true }));
    this.remove();
  }

  /** @internal */
  _start() {
    if (this.duration <= 0) return;
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.dismiss(), this.duration);
  }

  /** @internal Hover or focus holds the toast open; leaving restarts the full duration. */
  _pause = () => {
    clearTimeout(this._timer);
    this._timer = undefined;
  };

  /** @internal */
  _resume = () => {
    if (!this._closing && this._timer === undefined) this._start();
  };

  /** @internal */
  _onFocusIn = (event: FocusEvent) => {
    this._pause();
    const from = event.relatedTarget;
    if (from instanceof HTMLElement && !this.contains(from)) this._returnFocus = from;
  };

  /** @internal */
  _onClick = (event: Event) => {
    if ((event.target as Element).closest?.('.close')) this.dismiss();
  };


  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const icon = ICONS[this.variant] ?? ICONS.info;
    const heading = this.heading ? html`<div class="heading">${this.heading}</div>` : nothing;
    const announcement = this._announced ? `${this.heading} ${this.text}`.trim() : '';
    return html`<div class="frame${this._closing ? ' closing' : ''}"><div class="inner"><div class="toast">
      <span class="icon" aria-hidden="true">${unsafeHTML(icon)}</span>
      <div class="content" aria-hidden="true">${heading}<div class="message">${this.text}</div></div>
      ${this.dismissible ? html`<grantcodes-button class="close" size="sm" variant="ghost" color="inherit"><button type="button"><grantcodes-icon role="img" aria-label="Dismiss notification">${unsafeHTML(X)}</grantcodes-icon></button></grantcodes-button>` : nothing}
      <div class="announce" role="${this.variant === 'danger' ? 'alert' : 'status'}">${announcement}</div>
    </div></div></div>`;
  }
}

/**
 * Stacks toasts in a corner of the viewport. Keep one mounted and add toasts to it.
 *
 * @displayName Toast container
 * @status beta
 * @slot - grantcodes-toast elements.
 */
export class GrantCodesToastContainer extends Elena(HTMLElement) {
  static tagName = 'grantcodes-toast-container';
  static props: (string | ElenaPropObject)[] = ['position'];

  /**
   * Corner or edge of the viewport.
   * @property
   */
  position: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' = 'top-right';
}
