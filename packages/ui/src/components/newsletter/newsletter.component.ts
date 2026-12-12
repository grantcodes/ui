import { html, LitElement } from 'lit';
import sectionStyles from '../../lib/styles/section.css' with { type: 'css' };
import newsletterStyles from './newsletter.css' with { type: 'css' };
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };

export class GrantCodesNewsletter extends LitElement {
  declare action: string;
  declare align: 'start' | 'center';
  declare buttonLabel: string;
  declare disclaimer: string;
  declare method: 'get' | 'post';
  declare placeholder: string;
  declare text: string;
  declare title: string;
  declare variant: 'page' | 'raised' | 'brand';

  static styles = [sectionStyles, newsletterStyles, containerStyles];

  static properties = {
    /**
     * Section heading.
     * @type {string}
     */
    title: { type: String },
    /**
     * Optional supporting paragraph.
     * @type {string}
     */
    text: { type: String },
    /**
     * Form action URL.
     * @type {string}
     */
    action: { type: String },
    /**
     * Form submission method.
     * @type {'get' | 'post'}
     */
    method: { type: String },
    /**
     * Email input placeholder.
     * @type {string}
     */
    placeholder: { type: String },
    /**
     * Submit button label.
     * @type {string}
     */
    buttonLabel: { type: String, attribute: 'button-label' },
    /**
     * Optional small disclaimer text below the form.
     * @type {string}
     */
    disclaimer: { type: String },
    /**
     * Alignment of the heading, text and form.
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
    this.action = '';
    this.method = 'post';
    this.placeholder = 'Your email address';
    this.buttonLabel = 'Subscribe';
    this.disclaimer = '';
    this.align = 'start';
    this.variant = 'brand';
  }

  render() {
    return html`
			<section class="section newsletter">
				<grantcodes-container>
				<div class="section__header newsletter__body">
					<h2 class="section__title">${this.title}</h2>
					${this.text ? html`<p class="section__lead">${this.text}</p>` : null}
					<form
						class="newsletter__form"
						action=${this.action}
						method=${this.method}
					>
						<div class="newsletter__field">
							<label for="newsletter-email" class="newsletter__label"
								>Email address</label
							>
							<div class="newsletter__input-wrap">
								<input
									id="newsletter-email"
									type="email"
									name="email"
									class="newsletter__input"
									placeholder=${this.placeholder}
									required
									autocomplete="email"
								/>
							<button class="newsletter__submit" type="submit">
								${this.buttonLabel}
							</button>
							</div>
						</div>
					</form>
					${this.disclaimer ? html`<p class="newsletter__disclaimer">${this.disclaimer}</p>` : null}
				</div>
				</grantcodes-container>
			</section>
		`;
  }
}
