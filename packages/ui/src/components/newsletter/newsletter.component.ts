import { Elena, type ElenaPropObject, html, nothing } from '@elenajs/core';
import { generateId } from '../../lib/generate-id.js';

/**
 * An email signup section: heading, body copy (the text child), a form posting the email to
 * `action`, and an optional disclaimer.
 *
 * ```html
 * <grantcodes-newsletter heading="Stay in touch" action="/subscribe">One email a month.</grantcodes-newsletter>
 * ```
 *
 * @displayName Newsletter
 * @status beta
 */
export class GrantCodesNewsletter extends Elena(HTMLElement) {
  static tagName = 'grantcodes-newsletter';
  static props: (string | ElenaPropObject)[] = [
    'heading',
    'action',
    'method',
    'placeholder',
    'button',
    'disclaimer',
    'center',
    'variant',
  ];

  /**
   * Section heading.
   * @property
   */
  heading = '';

  /**
   * URL the form posts to.
   * @property
   */
  action = '';

  /**
   * Form method.
   * @property
   */
  method = 'post';

  /**
   * Placeholder of the email field.
   * @property
   */
  placeholder = 'Your email address';

  /**
   * Label of the submit button.
   * @property
   */
  button = 'Subscribe';

  /**
   * Small print under the form.
   * @property
   */
  disclaimer = '';

  /**
   * Centres the heading, text and form.
   * @property
   */
  center = false;

  /**
   * Background surface of the section.
   * @property
   */
  variant: 'page' | 'raised' | 'brand' = 'brand';

  /** @internal */
  _id = generateId('newsletter-email');

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    return html`
      <section class="section newsletter">
        <div class="container">
          <div class="section__header newsletter__body">
            <h2 class="section__title">${this.heading}</h2>
            ${this.text ? html`<p class="section__lead">${this.text}</p>` : nothing}
            <form class="newsletter__form" action="${this.action}" method="${this.method}">
              <div class="newsletter__field">
                <label for="${this._id}" class="newsletter__label">Email address</label>
                <div class="newsletter__input-wrap">
                  <input id="${this._id}" type="email" name="email" class="newsletter__input" placeholder="${this.placeholder}" required autocomplete="email" />
                  <button class="newsletter__submit" type="submit">${this.button}</button>
                </div>
              </div>
            </form>
            ${this.disclaimer ? html`<p class="newsletter__disclaimer">${this.disclaimer}</p>` : nothing}
          </div>
        </div>
      </section>
    `;
  }
}
