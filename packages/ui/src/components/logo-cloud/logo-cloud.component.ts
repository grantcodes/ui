import { Elena, type ElenaPropObject, html, nothing } from '@elenajs/core';

export interface LogoItem {
  name?: string;
  src?: string;
  alt?: string;
  href?: string;
}

/**
 * A row of customer or partner logos, greyscale until hovered when linked.
 *
 * ```html
 * <grantcodes-logo-cloud heading="Trusted by" logos='[{"name":"Acme","src":"/acme.svg"}]'></grantcodes-logo-cloud>
 * ```
 *
 * @displayName Logo cloud
 * @status beta
 */
export class GrantCodesLogoCloud extends Elena(HTMLElement) {
  static tagName = 'grantcodes-logo-cloud';
  static props: (string | ElenaPropObject)[] = ['heading', 'logos', 'center', 'variant'];

  /**
   * Optional line above the logos.
   * @property
   */
  heading = '';

  /**
   * Logos, as JSON in the attribute: `[{"name":"…","src":"…","alt":"…","href":"…"}]`.
   * @property
   */
  logos: LogoItem[] = [];

  /**
   * Centres the heading and logos.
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
    const logos = Array.isArray(this.logos) ? this.logos : [];
    return html`
      <section class="section logo-cloud">
        <div class="container">
          ${this.heading ? html`<p class="logo-cloud__title">${this.heading}</p>` : nothing}
          <ul class="logo-cloud__grid" role="list">
            ${logos.map((logo) => {
              const image = html`<img src="${logo.src ?? ''}" alt="${logo.alt ?? logo.name ?? ''}" class="logo-cloud__logo" loading="lazy" />`;
              return html`<li class="logo-cloud__item">${
                logo.href ? html`<a href="${logo.href}" class="logo-cloud__link" aria-label="${logo.name ?? ''}">${image}</a>` : image
              }</li>`;
            })}
          </ul>
        </div>
      </section>
    `;
  }
}
