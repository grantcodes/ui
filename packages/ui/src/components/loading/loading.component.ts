import { Elena } from '../../lib/elena.js';

/**
 * An indeterminate progress bar with a `status` role. Text inside is visually hidden and names
 * it; without text it is called "Loading".
 *
 * @displayName Loading
 * @status beta
 * @slot - Optional status text, visually hidden.
 */
export class GrantCodesLoading extends Elena(HTMLElement) {
  static tagName = 'grantcodes-loading';

  // Defaults on internals, so a consumer's own role or aria-* attributes still win.
  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  connectedCallback() {
    super.connectedCallback();
    if (!this._internals) return;
    this._internals.role = 'status';
    this._internals.ariaBusy = 'true';
    this._internals.ariaLabel = this.textContent?.trim() ? null : 'Loading';
  }
}
