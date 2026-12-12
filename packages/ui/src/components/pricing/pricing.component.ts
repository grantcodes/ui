import { Elena, type ElenaPropObject, html, nothing, unsafeHTML } from '@elenajs/core';
import { Check, Minus } from '../../icons.js';
import { restoreNested } from '../../lib/restore-nested.js';
import '../button/button.js';
import '../icon/icon.js';

export interface PricingFeature {
  text?: string;
  included?: boolean;
}

export interface PricingTier {
  name?: string;
  price?: string;
  period?: string;
  description?: string;
  features?: PricingFeature[];
  cta?: { label?: string; href?: string };
  highlighted?: boolean;
}

/**
 * Pricing tiers side by side, each with a price, features and a call to action.
 *
 * ```html
 * <grantcodes-pricing heading="Plans" tiers='[{"name":"Pro","price":"$9","period":"month","cta":{"label":"Buy","href":"/buy"}}]'></grantcodes-pricing>
 * ```
 *
 * @displayName Pricing
 * @status beta
 */
export class GrantCodesPricing extends Elena(HTMLElement) {
  static tagName = 'grantcodes-pricing';
  static props: (string | ElenaPropObject)[] = ['heading', 'subtitle', 'tiers', 'center', 'variant'];

  /**
   * Optional section heading.
   * @property
   */
  heading = '';

  /**
   * Optional supporting text below the heading.
   * @property
   */
  subtitle = '';

  /**
   * Tiers, as JSON in the attribute.
   * @property
   */
  tiers: PricingTier[] = [];

  /**
   * Centres the heading and subtitle.
   * @property
   */
  center = false;

  /**
   * Background surface of the section.
   * @property
   */
  variant: 'page' | 'raised' | 'brand' = 'page';

  updated() {
    super.updated();
    restoreNested(this);
  }

  /** @internal */
  renderTier(tier: PricingTier) {
    return html`<li class="${tier.highlighted ? 'pricing__tier pricing__tier--highlighted' : 'pricing__tier'}">
      <div class="pricing__tier-header">
        <h3 class="pricing__tier-name">${tier.name ?? ''}</h3>
        <div class="pricing__price-wrap">
          <span class="pricing__price">${tier.price ?? ''}</span>
          ${tier.period ? html`<span class="pricing__period">/${tier.period}</span>` : nothing}
        </div>
        ${tier.description ? html`<p class="pricing__tier-desc">${tier.description}</p>` : nothing}
      </div>
      <ul class="pricing__features" role="list">
        ${(tier.features ?? []).map(
          (feature) => html`<li class="${feature.included ? 'pricing__feature' : 'pricing__feature pricing__feature--excluded'}">
            <grantcodes-icon class="pricing__feature-icon" aria-hidden="true">${unsafeHTML(feature.included ? Check : Minus)}</grantcodes-icon>
            ${feature.text ?? ''}
            ${feature.included ? nothing : html`<span class="pricing__feature-status">Not included</span>`}
          </li>`,
        )}
      </ul>
      ${tier.cta?.href ? html`<div class="pricing__cta"><grantcodes-button href="${tier.cta.href}" text="${tier.cta.label ?? ''}"></grantcodes-button></div>` : nothing}
    </li>`;
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const tiers = Array.isArray(this.tiers) ? this.tiers : [];
    return html`
      <section class="section pricing">
        <div class="container">
          ${
            this.heading || this.subtitle
              ? html`<div class="section__header">${this.heading ? html`<h2 class="section__title">${this.heading}</h2>` : nothing}${this.subtitle ? html`<p class="section__lead">${this.subtitle}</p>` : nothing}</div>`
              : nothing
          }
          <ul class="pricing__grid" role="list">${tiers.map((tier) => this.renderTier(tier))}</ul>
        </div>
      </section>
    `;
  }
}
