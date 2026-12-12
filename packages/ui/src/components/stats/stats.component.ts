import { html, LitElement } from 'lit';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import statsStyles from './stats.css' with { type: 'css' };
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };

interface StatItem {
  value?: string;
  label?: string;
  context?: string;
}

export class GrantCodesStats extends LitElement {
  declare align: 'start' | 'center';
  declare columns: number;
  declare items: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, statsStyles, containerStyles];

  static properties = {
    /**
     * Optional section heading.
     * @type {string}
     */
    title: { type: String },
    /**
     * Stat items as a JSON string array: `[{"label":"...","value":"...","context":"..."}]`.
     * @type {string}
     */
    items: { type: String },
    /**
     * Number of columns in the grid (1–6).
     * @type {number}
     */
    columns: { type: Number },
    /**
     * Alignment of the heading and stat items.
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
    this.columns = 4;
    this.align = 'start';
    this.variant = 'page';
  }

  get _items(): StatItem[] {
    try {
      return JSON.parse(this.items) as StatItem[];
    } catch {
      return [];
    }
  }

  render() {
    const items = this._items;
    return html`
			<section class="section stats">
				<grantcodes-container>
					${
            this.title
              ? html`<div class="section__header"><h2 class="section__title">${this.title}</h2></div>`
              : null
          }
					<ul
						class="stats__grid"
						style="--columns: ${this.columns}"
						role="list"
					>
						${items.map(
              (item) => html`
								<li class="stats__item">
									<span class="stats__value">${item.value}</span>
									<span class="stats__label">${item.label}</span>
									${item.context ? html`<span class="stats__context">${item.context}</span>` : null}
								</li>
							`,
            )}
					</ul>
				</grantcodes-container>
			</section>
		`;
  }
}
