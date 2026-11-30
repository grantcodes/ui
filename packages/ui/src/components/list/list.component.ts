import { html, LitElement } from 'lit';
import listStyles from './list.css' with { type: 'css' };

export class GrantCodesList extends LitElement {
  declare plain: boolean;

  static styles = [listStyles];

  static properties = {
    /**
     * Removes the dividers between items, e.g. for navigation lists.
     * @type {boolean}
     */
    plain: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    this.plain = false;
    // The SSR DOM shim has no attachInternals().
    if (typeof this.attachInternals === 'function') this.attachInternals().role = 'list';
  }

  render() {
    return html`<slot></slot>`;
  }
}
