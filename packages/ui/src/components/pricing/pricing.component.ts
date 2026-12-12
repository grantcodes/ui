import { html, LitElement } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { Check, Minus } from 'lucide-static';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import pricingStyles from './pricing.css' with { type: 'css' };
import '../button/button.js';
import '../icon/icon.js';
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };
// Until this component moves to Elena: light-DOM grantcodes-button styles do not reach its shadow root.
import buttonStyles from '../button/button.css' with { type: 'css' };

interface PricingFeature {
  text?: string;
  included?: boolean;
}

interface PricingTier {
  name?: string;
  price?: string;
  period?: string;
  description?: string;
  features?: PricingFeature[];
  cta: { label?: string; href?: string };
  highlighted?: boolean;
}

export class GrantCodesPricing extends LitElement {
  declare align: 'start' | 'center';
  declare subtitle: string;
  declare tiers: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, pricingStyles, containerStyles, buttonStyles];

  static properties = {
    /**
     * Optional section heading.
     * @type {string}
     */
    title: { type: String },
    /**
     * Optional supporting text below the heading.
     * @type {string}
     */
    subtitle: { type: String },
    /**
     * Pricing tiers as a JSON string array.
     * Each tier: `{"name":"...","price":"...","period":"...","description":"...","features":[{"text":"...","included":true}],"cta":{"label":"...","href":"..."},"highlighted":false}`.
     * @type {string}
     */
    tiers: { type: String },
    /**
     * Alignment of the heading and subtitle.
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
    this.subtitle = '';
    this.tiers = '[]';
    this.align = 'start';
    this.variant = 'page';
  }

  get _tiers(): PricingTier[] {
    try {
      return JSON.parse(this.tiers) as PricingTier[];
    } catch {
      return [];
    }
  }

  render() {
    const tiers = this._tiers;
    return html`
			<section class="section pricing">
				<grantcodes-container>
					${
            this.title || this.subtitle
              ? html`<div class="section__header">
									${this.title ? html`<h2 class="section__title">${this.title}</h2>` : null}
									${this.subtitle ? html`<p class="section__lead">${this.subtitle}</p>` : null}
								</div>`
              : null
          }
					<ul class="pricing__grid" role="list">
						${tiers.map(
              (tier) => html`
								<li
									class="pricing__tier${tier.highlighted ? ' pricing__tier--highlighted' : ''}"
								>
									<div class="pricing__tier-header">
										<h3 class="pricing__tier-name">${tier.name}</h3>
										<div class="pricing__price-wrap">
											<span class="pricing__price">${tier.price}</span>
											${
                        tier.period
                          ? html`<span class="pricing__period"
														>/${tier.period}</span
													>`
                          : null
                      }
										</div>
										${
                      tier.description
                        ? html`<p class="pricing__tier-desc">
													${tier.description}
												</p>`
                        : null
                    }
									</div>
									<ul class="pricing__features" role="list">
										${(tier.features ?? []).map(
                      (feature) => html`
												<li
													class="pricing__feature${
                            feature.included ? '' : ' pricing__feature--excluded'
                          }"
												>
													<grantcodes-icon class="pricing__feature-icon" aria-hidden="true"
														>${unsafeHTML(feature.included ? Check : Minus)}</grantcodes-icon
													>
												${feature.text}
												${feature.included ? null : html`<span class="pricing__feature-status">Not included</span>`}
												</li>
											`,
                    )}
									</ul>
									<div class="pricing__cta">
										<grantcodes-button href=${tier.cta.href}
											>${tier.cta.label}</grantcodes-button
										>
									</div>
								</li>
							`,
            )}
					</ul>
				</grantcodes-container>
			</section>
		`;
  }
}
