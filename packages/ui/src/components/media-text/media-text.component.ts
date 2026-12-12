import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import mediaTextStyles from './media-text.css' with { type: 'css' };
import '../button/button.js';
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };
// Until this component moves to Elena: light-DOM grantcodes-button styles do not reach its shadow root.
import buttonStyles from '../button/button.css' with { type: 'css' };

export class GrantCodesMediaText extends LitElement {
  declare cta: string;
  declare media: string;
  declare reverse: boolean;
  declare text: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, mediaTextStyles, containerStyles, buttonStyles];

  static properties = {
    /**
     * Section heading.
     * @type {string}
     */
    title: { type: String },
    /**
     * Body text paragraph.
     * @type {string}
     */
    text: { type: String },
    /**
     * Media object as a JSON string: `{"src","alt","kind":"image|video","width","height","poster","loading"}`.
     * @type {string}
     */
    media: { type: String },
    /**
     * When true, the media appears on the right and text on the left.
     * @type {boolean}
     */
    reverse: { type: Boolean, reflect: true },
    /**
     * Optional CTA as a JSON string: `{"label":"...","href":"..."}`.
     * @type {string}
     */
    cta: { type: String },
    /**
     * Background surface of the section.
     * @type {'page' | 'raised' | 'brand'}
     */
    variant: { type: String, reflect: true },
  };

  constructor() {
    super();
    this.title = '';
    this.text = '';
    this.media = '';
    this.reverse = false;
    this.cta = '';
    this.variant = 'page';
  }

  get _media() {
    try {
      return this.media ? JSON.parse(this.media) : null;
    } catch {
      return null;
    }
  }

  get _cta() {
    try {
      return this.cta ? JSON.parse(this.cta) : null;
    } catch {
      return null;
    }
  }

  render() {
    const media = this._media;
    const cta = this._cta;
    return html`
			<section class="section media-text">
				<grantcodes-container>
				<div class="media-text__grid">
					<div class="media-text__media">
						${
              media?.kind === 'video'
                ? html`<video
									src=${media.src}
									class="media-text__video"
									poster=${ifDefined(media.poster)}
									width=${ifDefined(media.width)}
									height=${ifDefined(media.height)}
									controls
									preload="metadata"
									aria-label=${media.alt ?? ''}
								></video>`
                : html`<img
									src=${media?.src ?? ''}
									alt=${media?.alt ?? ''}
									class="media-text__image"
									width=${ifDefined(media?.width)}
									height=${ifDefined(media?.height)}
									loading=${media?.loading ?? 'eager'}
								/>`
            }
					</div>
					<div class="media-text__content">
						<h2 class="section__title">${this.title}</h2>
						<p class="section__lead">${this.text}</p>
						${
              cta
                ? html`<grantcodes-button href=${cta.href}
									>${cta.label}</grantcodes-button
								>`
                : null
            }
					</div>
				</div>
				</grantcodes-container>
			</section>
		`;
  }
}
