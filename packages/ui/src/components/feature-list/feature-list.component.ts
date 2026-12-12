import { Elena, type ElenaPropObject, html, nothing, unsafeHTML } from '@elenajs/core';
import * as icons from 'lucide-static';
import '../icon/icon.js';

export interface FeatureItem {
  title?: string;
  description?: string;
  /** A Lucide icon name in kebab case, such as `shield-check`. */
  icon?: string;
  href?: string;
}

function iconSvg(name?: string) {
  if (!name) return undefined;
  const key = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  const svg = (icons as Record<string, unknown>)[key];
  return typeof svg === 'string' ? svg : undefined;
}

/**
 * A grid of features, each with an optional icon, a title, a description and a link.
 *
 * ```html
 * <grantcodes-feature-list heading="Why us" items='[{"title":"Fast","icon":"zap"}]'></grantcodes-feature-list>
 * ```
 *
 * @displayName Feature list
 * @status beta
 */
export class GrantCodesFeatureList extends Elena(HTMLElement) {
  static tagName = 'grantcodes-feature-list';
  static props: (string | ElenaPropObject)[] = ['heading', 'subtitle', 'items', 'columns', 'center', 'variant'];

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
   * Features, as JSON in the attribute: `[{"title":"…","description":"…","icon":"…","href":"…"}]`.
   * @property
   */
  items: FeatureItem[] = [];

  /**
   * Most columns in the grid (1-4); fewer when the space is narrow.
   * @property
   */
  columns = 3;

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

  /** @internal */
  renderItem(item: FeatureItem) {
    const svg = iconSvg(item.icon);
    const body = html`${svg ? html`<grantcodes-icon class="feature-list__icon" aria-hidden="true">${unsafeHTML(svg)}</grantcodes-icon>` : nothing}<h3 class="feature-list__item-title">${item.title ?? ''}</h3>${item.description ? html`<p class="feature-list__item-desc">${item.description}</p>` : nothing}`;
    return item.href
      ? html`<a href="${item.href}" class="feature-list__link">${body}</a>`
      : html`<div class="feature-list__content">${body}</div>`;
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const items = Array.isArray(this.items) ? this.items : [];
    return html`
      <section class="section">
        <div class="container">
          ${
            this.heading || this.subtitle
              ? html`<div class="section__header">${this.heading ? html`<h2 class="section__title">${this.heading}</h2>` : nothing}${this.subtitle ? html`<p class="section__lead">${this.subtitle}</p>` : nothing}</div>`
              : nothing
          }
          <ul class="feature-list__grid" style="${`--columns: ${this.columns}`}" role="list">
            ${items.map((item) => html`<li class="feature-list__item">${this.renderItem(item)}</li>`)}
          </ul>
        </div>
      </section>
    `;
  }
}
