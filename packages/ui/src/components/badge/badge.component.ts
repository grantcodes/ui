import { LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { html } from 'lit/static-html.js';
import badgeStyles from './badge.css' with { type: 'css' };

export class GrantCodesBadge extends LitElement {
  declare size: 'sm' | 'md';
  declare variant: string;

  static styles = [badgeStyles];

  static properties = {
    size: { type: String, reflect: true },
    variant: { type: String },
  };

  constructor() {
    super();

    /**
     * Visual variant of the badge
     * @type {'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'}
     */
    this.variant = 'neutral';
    /** @type {'sm' | 'md'} */
    this.size = 'md';
  }

  render() {
    const classes = classMap({
      badge: true,
      [`badge--${this.variant}`]: Boolean(this.variant),
    });

    return html`
			<span class=${classes}>
				<span class="badge__content">
					<slot></slot>
				</span>
			</span>
		`;
  }
}
