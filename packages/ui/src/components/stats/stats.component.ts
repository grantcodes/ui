import { Elena, type ElenaPropObject, html, nothing } from '@elenajs/core';

export interface StatItem {
  value?: string;
  label?: string;
  context?: string;
}

/**
 * Headline numbers in a grid: each a value, a label and optional context.
 *
 * ```html
 * <grantcodes-stats heading="In numbers" items='[{"value":"99.9%","label":"Uptime"}]'></grantcodes-stats>
 * ```
 *
 * @displayName Stats
 * @status beta
 */
export class GrantCodesStats extends Elena(HTMLElement) {
  static tagName = 'grantcodes-stats';
  static props: (string | ElenaPropObject)[] = ['heading', 'items', 'columns', 'center', 'variant'];

  /**
   * Optional section heading.
   * @property
   */
  heading = '';

  /**
   * Stats, as JSON in the attribute: `[{"value":"…","label":"…","context":"…"}]`.
   * @property
   */
  items: StatItem[] = [];

  /**
   * Most columns in the grid (1-6); fewer when the space is narrow.
   * @property
   */
  columns = 4;

  /**
   * Centres the heading and stats.
   * @property
   */
  center = false;

  /**
   * Background surface of the section.
   * @property
   */
  variant: 'page' | 'raised' | 'brand' = 'page';

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const items = Array.isArray(this.items) ? this.items : [];
    return html`
      <section class="section">
        <div class="container">
          ${this.heading ? html`<div class="section__header"><h2 class="section__title">${this.heading}</h2></div>` : nothing}
          <ul class="stats__grid" style="${`--columns: ${this.columns}`}" role="list">
            ${items.map(
              (item) => html`<li class="stats__item">
                <span class="stats__value">${item.value ?? ''}</span>
                <span class="stats__label">${item.label ?? ''}</span>
                ${item.context ? html`<span class="stats__context">${item.context}</span>` : nothing}
              </li>`,
            )}
          </ul>
        </div>
      </section>
    `;
  }
}
