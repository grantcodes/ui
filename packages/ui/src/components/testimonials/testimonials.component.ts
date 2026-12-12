import { Elena, type ElenaPropObject, html, nothing } from '@elenajs/core';
import { restoreNested } from '../../lib/restore-nested.js';
import '../card/card.js';
import '../person/person.js';

export interface TestimonialItem {
  quote?: string;
  name?: string;
  /** Job title. */
  role?: string;
  company?: string;
  avatar?: string;
}

/**
 * Quotes from customers, each with the person's name, job and avatar.
 *
 * ```html
 * <grantcodes-testimonials heading="Loved by teams" items='[{"quote":"…","name":"Ada","role":"CTO"}]'></grantcodes-testimonials>
 * ```
 *
 * @displayName Testimonials
 * @status beta
 */
export class GrantCodesTestimonials extends Elena(HTMLElement) {
  static tagName = 'grantcodes-testimonials';
  static props: (string | ElenaPropObject)[] = ['heading', 'items', 'layout', 'center', 'variant'];

  /**
   * Optional section heading.
   * @property
   */
  heading = '';

  /**
   * Quotes, as JSON in the attribute: `[{"quote":"…","name":"…","role":"…","company":"…","avatar":"…"}]`.
   * @property
   */
  items: TestimonialItem[] = [];

  /**
   * `cards` in a grid, or a single-column `list`.
   * @property
   */
  layout: 'cards' | 'list' = 'cards';

  /**
   * Centres the heading and quotes.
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

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const items = Array.isArray(this.items) ? this.items : [];
    return html`
      <section class="section testimonials">
        <div class="container">
          ${this.heading ? html`<div class="section__header"><h2 class="section__title">${this.heading}</h2></div>` : nothing}
          <ul class="${`testimonials__grid testimonials__grid--${this.layout}`}" role="list">
            ${items.map(
              (item) => html`<li class="testimonials__item">
                <grantcodes-card>
                  <blockquote class="testimonials__quote"><p class="testimonials__text">&ldquo;${item.quote ?? ''}&rdquo;</p></blockquote>
                  <footer class="testimonials__attribution" slot="footer">
                    <grantcodes-person name="${item.name ?? ''}" job="${item.role ?? ''}" company="${item.company ?? ''}" avatar="${item.avatar ?? ''}" size="small"></grantcodes-person>
                  </footer>
                </grantcodes-card>
              </li>`,
            )}
          </ul>
        </div>
      </section>
    `;
  }
}
