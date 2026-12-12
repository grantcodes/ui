import { html, LitElement } from 'lit';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import logoCloudStyles from './logo-cloud.css' with { type: 'css' };
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };

interface LogoItem {
  name?: string;
  src?: string;
  alt?: string;
  href?: string;
}

export class GrantCodesLogoCloud extends LitElement {
  declare align: 'start' | 'center';
  declare logos: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, logoCloudStyles, containerStyles];

  static properties = {
    /**
     * Optional label shown above the logos.
     * @type {string}
     */
    title: { type: String },
    /**
     * Logo items as a JSON string array: `[{"name":"...","src":"...","alt":"...","href":"..."}]`.
     * @type {string}
     */
    logos: { type: String },
    /**
     * Alignment of the label and logo row.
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
    this.logos = '[]';
    this.align = 'start';
    this.variant = 'page';
  }

  get _logos(): LogoItem[] {
    try {
      return JSON.parse(this.logos) as LogoItem[];
    } catch {
      return [];
    }
  }

  render() {
    const logos = this._logos;
    return html`
			<section class="section logo-cloud">
				<grantcodes-container>
					${this.title ? html`<p class="logo-cloud__title">${this.title}</p>` : null}
					<ul class="logo-cloud__grid" role="list">
						${logos.map(
              (logo) => html`
								<li class="logo-cloud__item">
									${
                    logo.href
                      ? html`
												<a
													href=${logo.href}
													class="logo-cloud__link"
													aria-label=${logo.name}
												>
													<img
														src=${logo.src}
														alt=${logo.alt ?? logo.name}
														class="logo-cloud__logo"
														loading="lazy"
													/>
												</a>
											`
                      : html`
												<img
													src=${logo.src}
													alt=${logo.alt ?? logo.name}
													class="logo-cloud__logo"
													loading="lazy"
												/>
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
