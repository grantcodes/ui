import { type ElenaPropObject, html, nothing } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * An animated hamburger button for opening a menu. It is controlled: listen for `click` and set
 * `expanded`.
 *
 * @displayName Menu toggle
 * @status beta
 * @event click - From the button.
 */
export class GrantCodesMenuToggle extends Elena(HTMLElement) {
  static tagName = 'grantcodes-menu-toggle';
  static events = ['click', 'focus', 'blur'];
  static props: (string | ElenaPropObject)[] = ['expanded', 'controls'];

  /**
   * Whether the menu it controls is open; turns the icon into a cross.
   * @property
   */
  expanded = false;

  /**
   * `id` of the menu it opens, rendered as `aria-controls`.
   * @property
   */
  controls = '';

  // Own methods so Elena skips installing its forwarders: it assigns them onto the prototype, and
  // where something up the chain defines `focus` as an accessor (test instrumentation does), the
  // assignment patches every element's focus instead.
  focus(options?: FocusOptions) {
    this.element?.focus(options);
  }

  blur() {
    this.element?.blur();
  }

  click() {
    this.element?.click();
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    return html`<button
      type="button"
      class="menu-toggle focus-ring"
      aria-label="${this.expanded ? 'Close menu' : 'Open menu'}"
      aria-expanded="${String(this.expanded)}"
      ${this.controls ? html`aria-controls="${this.controls}"` : nothing}
    ><span class="icon" aria-hidden="true"></span></button>`;
  }
}
