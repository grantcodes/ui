import { html, LitElement } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import * as icons from 'lucide-static';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import featureListStyles from './feature-list.css' with { type: 'css' };
import '../icon/icon.js';
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-icon styles do not reach its shadow root.
import iconStyles from '../icon/icon.css' with { type: 'css' };
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };

interface FeatureItem {
  title?: string;
  description?: string;
  icon?: string;
  href?: string;
}

export class GrantCodesFeatureList extends LitElement {
  declare align: 'start' | 'center';
  declare columns: number;
  declare items: string;
  declare subtitle: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, featureListStyles, iconStyles, containerStyles];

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
     * Feature items as a JSON string array: `[{"title":"...","description":"...","icon":"...","href":"..."}]`.
     * @type {string}
     */
    items: { type: String },
    /**
     * Number of columns in the grid (1–4).
     * @type {number}
     */
    columns: { type: Number },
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
    this.items = '[]';
    this.columns = 3;
    this.align = 'start';
    this.variant = 'page';
  }

  get _items(): FeatureItem[] {
    try {
      return JSON.parse(this.items) as FeatureItem[];
    } catch {
      return [];
    }
  }

  _iconSvg(name?: string) {
    if (!name) return null;
    // Convert kebab-case to PascalCase for lucide-static lookup
    const key = name
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const entry = Object.entries(icons).find(([iconName]) => iconName === key);
    return entry ? entry[1] : null;
  }

  _renderIcon(name?: string) {
    const svg = this._iconSvg(name);
    if (!svg) return null;
    return html`<grantcodes-icon class="feature-list__icon" aria-hidden="true">${unsafeHTML(svg)}</grantcodes-icon>`;
  }

  render() {
    const items = this._items;
    return html`
			<section class="section feature-list">
				<grantcodes-container>
					${
            this.title || this.subtitle
              ? html`<div class="section__header">
									${this.title ? html`<h2 class="section__title">${this.title}</h2>` : null}
									${this.subtitle ? html`<p class="section__lead">${this.subtitle}</p>` : null}
								</div>`
              : null
          }
					<ul
						class="feature-list__grid"
						style="--columns: ${this.columns}"
						role="list"
					>
						${items.map(
              (item) => html`
								<li class="feature-list__item">
									${
                    item.href
                      ? html`
												<a href=${item.href} class="feature-list__link">
												${this._renderIcon(item.icon)}
												<h3 class="feature-list__item-title">
														${item.title}
													</h3>
													${
                            item.description
                              ? html`<p class="feature-list__item-desc">
																${item.description}
															</p>`
                              : null
                          }
												</a>
											`
                      : html`
												<div class="feature-list__content">
												${this._renderIcon(item.icon)}
												<h3 class="feature-list__item-title">
														${item.title}
													</h3>
													${
                            item.description
                              ? html`<p class="feature-list__item-desc">
																${item.description}
															</p>`
                              : null
                          }
												</div>
											`
                  }
								</li>
							`,
            )}
					</ul>
				</grantcodes-container>
			</section>
		`;
  }
}
