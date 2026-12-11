import { html, LitElement } from 'lit';
import { SlotPresenceController } from '../../lib/slot-presence-controller.js';
import heroStyles from './hero.css' with { type: 'css' };
import '../button/button.js';
import '../container/container.js';

/**
 * @slot - Extra content below the text, such as a second action.
 * @slot media - An image, screenshot or video shown beside the text on wide screens.
 * @slot background - Decorative shapes behind the content, such as grantcodes-shape.
 */
export class GrantCodesHero extends LitElement {
  declare button: string;
  declare center: boolean;
  declare href: string;
  declare size: string;
  declare subtitle: string;
  declare variant: 'brand' | 'plain';
  declare _hasMedia: boolean;

  static styles = [heroStyles];

  static properties = {
    /**
     * Main heading text.
     * @type {string}
     */
    title: { type: String },
    /**
     * Supporting paragraph text shown below the title.
     * @type {string}
     */
    subtitle: { type: String },
    /**
     * Label for the CTA button. Only rendered when `href` is also set.
     * @type {string}
     */
    button: { type: String },
    /**
     * URL the CTA button links to.
     * @type {string}
     */
    href: { type: String },
    /**
     * Controls the vertical height of the hero section.
     * @type {'sm' | 'md' | 'lg'}
     */
    size: { type: String, reflect: true },
    /**
     * Whether to center-align text content.
     * @type {boolean}
     */
    center: { type: Boolean, reflect: true },
    /**
     * Surface: a flat brand colour, or the plain page background.
     * @type {'brand' | 'plain'}
     */
    variant: { type: String, reflect: true },
    _hasMedia: { state: true },
  };

  constructor() {
    super();
    this.title = '';
    this.subtitle = '';
    this.button = '';
    this.href = '';
    this.size = 'md';
    this.center = false;
    this.variant = 'brand';
    this._hasMedia = false;
    new SlotPresenceController(this, 'media', (present) => {
      this._hasMedia = present;
    });
  }

  render() {
    return html`
			<section class="hero${this._hasMedia ? ' hero--media' : ''}">
				<slot name="background"></slot>
				<grantcodes-container>
					<div class="hero__grid">
						<div class="hero__content">
							<h1 class="hero__title">${this.title}</h1>
							${this.subtitle ? html`<p class="hero__text">${this.subtitle}</p>` : null}
							${
                this.href && this.button
                  ? html`<grantcodes-button href=${this.href}
										>${this.button}</grantcodes-button
									>`
                  : null
              }
							<slot></slot>
						</div>
						<div class="hero__media" ?hidden=${!this._hasMedia}>
							<slot name="media"></slot>
						</div>
					</div>
				</grantcodes-container>
			</section>
		`;
  }
}
