import { html, LitElement } from 'lit';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import ctaStyles from './cta.css' with { type: 'css' };
import '../button/button.js';
import '../container/container.js';

export class GrantCodesCta extends LitElement {
  declare align: 'start' | 'center';
  declare primaryAction: string;
  declare secondaryAction: string;
  declare text: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, ctaStyles];

  static properties = {
    /**
     * Main heading text.
     * @type {string}
     */
    title: { type: String },
    /**
     * Supporting paragraph text.
     * @type {string}
     */
    text: { type: String },
    /**
     * Primary CTA as a JSON string: `{"label":"...","href":"..."}`.
     * @type {string}
     */
    primaryAction: { type: String, attribute: 'primary-action' },
    /**
     * Secondary CTA as a JSON string: `{"label":"...","href":"..."}`.
     * @type {string}
     */
    secondaryAction: { type: String, attribute: 'secondary-action' },
    /**
     * Alignment of the heading, text and actions.
     * @type {'start' | 'center'}
     */
    align: { type: String, reflect: true },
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
    this.primaryAction = '';
    this.secondaryAction = '';
    this.align = 'start';
    this.variant = 'page';
  }

  get _primaryAction() {
    try {
      return this.primaryAction ? JSON.parse(this.primaryAction) : null;
    } catch {
      return null;
    }
  }

  get _secondaryAction() {
    try {
      return this.secondaryAction ? JSON.parse(this.secondaryAction) : null;
    } catch {
      return null;
    }
  }

  render() {
    const primary = this._primaryAction;
    const secondary = this._secondaryAction;
    return html`
			<section class="section cta">
				<grantcodes-container>
					<div class="section__header cta__header">
						<h2 class="section__title">${this.title}</h2>
						${this.text ? html`<p class="section__lead">${this.text}</p>` : null}
						${
              primary || secondary
                ? html`
									<div class="cta__actions">
										${
                      primary
                        ? html`<grantcodes-button href=${primary.href}
													>${primary.label}</grantcodes-button
												>`
                        : null
                    }
										${
                      secondary
                        ? html`<grantcodes-button
													variant="ghost"
													color="inherit"
													href=${secondary.href}
													>${secondary.label}</grantcodes-button
												>`
                        : null
                    }
									</div>
								`
                : null
            }
					</div>
				</grantcodes-container>
			</section>
		`;
  }
}
