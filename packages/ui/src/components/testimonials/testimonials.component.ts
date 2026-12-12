import { html, LitElement } from 'lit';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import testimonialsStyles from './testimonials.css' with { type: 'css' };
import '../card/card.js';
import '../person/person.js';
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };

interface TestimonialItem {
  quote?: string;
  name?: string;
  role?: string;
  company?: string;
  avatar?: string;
}

export class GrantCodesTestimonials extends LitElement {
  declare align: 'start' | 'center';
  declare items: string;
  declare layout: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, testimonialsStyles, containerStyles];

  static properties = {
    /**
     * Optional section heading.
     * @type {string}
     */
    title: { type: String },
    /**
     * Testimonial items as a JSON string array: `[{"quote":"...","name":"...","role":"...","company":"...","avatar":"..."}]`.
     * @type {string}
     */
    items: { type: String },
    /**
     * Display layout of the testimonials.
     * @type {'cards' | 'list'}
     */
    layout: { type: String, reflect: true },
    /**
     * Alignment of the section heading.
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
    this.items = '[]';
    this.layout = 'cards';
    this.align = 'start';
    this.variant = 'page';
  }

  get _items(): TestimonialItem[] {
    try {
      return JSON.parse(this.items) as TestimonialItem[];
    } catch {
      return [];
    }
  }

  render() {
    const items = this._items;
    return html`
			<section class="section testimonials">
				<grantcodes-container>
					${
            this.title
              ? html`<div class="section__header"><h2 class="section__title">${this.title}</h2></div>`
              : null
          }
					<ul
						class="testimonials__grid testimonials__grid--${this.layout}"
						role="list"
					>
						${items.map(
              (item) => html`
								<li class="testimonials__item">
									<grantcodes-card>
										<blockquote class="testimonials__quote">
											<p class="testimonials__text">
												&ldquo;${item.quote}&rdquo;
											</p>
										</blockquote>
										<footer class="testimonials__attribution" slot="footer">
											<grantcodes-person
												name=${item.name ?? ''}
												role=${item.role ?? ''}
												company=${item.company ?? ''}
												avatar=${item.avatar ?? ''}
												size="small"
											></grantcodes-person>
										</footer>
									</grantcodes-card>
								</li>
							`,
            )}
					</ul>
				</grantcodes-container>
			</section>
		`;
  }
}
