import { html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import listItemStyles from './list-item.css' with { type: 'css' };

/**
 * @slot - Title. Wrapped in the row link when `href` is set.
 * @slot start - Leading media: avatar, icon, checkbox or time.
 * @slot description - Secondary text and badges, laid out in a wrapping row.
 * @slot end - Trailing actions, counts or meta.
 * @csspart base - The row.
 * @csspart link - The row link, rendered when `href` is set.
 */
export class GrantCodesListItem extends LitElement {
  declare current: boolean;
  declare href: string | undefined;
  declare rel: string | undefined;
  declare target: string | undefined;

  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static styles = [listItemStyles];

  static properties = {
    /**
     * Makes the whole row a link. Controls in other slots stay operable.
     * @type {string}
     */
    href: { type: String },
    /**
     * Where to open the row link, e.g. `_blank`.
     * @type {string}
     */
    target: { type: String },
    /**
     * Relationship of the row link, e.g. `noopener`.
     * @type {string}
     */
    rel: { type: String },
    /**
     * Marks the item as the current page and highlights it.
     * @type {boolean}
     */
    current: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    this.current = false;
    // The SSR DOM shim has no attachInternals().
    if (typeof this.attachInternals === 'function') this.attachInternals().role = 'listitem';
  }

  render() {
    const classes = classMap({
      item: true,
      'item--link': Boolean(this.href),
      'item--current': this.current,
    });
    const title = this.href
      ? html`<a part="link" class="item__link" href=${this.href} target=${this.target ?? nothing} rel=${this.rel ?? nothing} aria-current=${this.current ? 'page' : nothing}><slot></slot></a>`
      : html`<slot></slot>`;

    return html`
      <div part="base" class=${classes}>
        <slot name="start"></slot>
        <div class="item__content">
          <div class="item__title">${title}</div>
          <div class="item__description"><slot name="description"></slot></div>
        </div>
        <slot name="end"></slot>
      </div>
    `;
  }
}
