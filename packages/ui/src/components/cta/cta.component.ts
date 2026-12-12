import { Elena, type ElenaPropObject, html, nothing } from '@elenajs/core';
import { restoreNested } from '../../lib/restore-nested.js';
import '../button/button.js';

export interface CtaAction {
  label: string;
  href: string;
}

// html escaping does not stop script URLs, so drop them before they reach an href.
const safeHref = (href: string) => (/^\s*(javascript|data|vbscript):/i.test(href) ? '#' : href);

/**
 * A call-to-action section: a heading, body copy (the text child) and up to two links. The
 * first action is a solid button, the rest are ghost buttons.
 *
 * ```html
 * <grantcodes-cta
 *   heading="Ready to start?"
 *   actions='[{"label":"Sign up","href":"/signup"},{"label":"Contact us","href":"/contact"}]'
 * >Try it free for 30 days.</grantcodes-cta>
 * ```
 *
 * @displayName Call to action
 * @status beta
 */
export class GrantCodesCta extends Elena(HTMLElement) {
  static tagName = 'grantcodes-cta';
  static props: (string | ElenaPropObject)[] = ['heading', 'center', 'variant', 'actions'];

  /**
   * Section heading. Also shown before hydration.
   * @property
   */
  heading = '';

  /**
   * Centres the heading, text and actions.
   * @property
   */
  center = false;

  /**
   * Background surface of the section.
   * @property
   */
  variant: 'page' | 'raised' | 'brand' = 'page';

  /**
   * Links shown as buttons, as JSON in the attribute: `[{"label":"…","href":"…"}]`.
   * @property
   */
  actions: CtaAction[] = [];

  /** @internal */
  renderAction(action: CtaAction, index: number) {
    const secondary = index ? html`variant="ghost" color="inherit"` : nothing;
    return html`<grantcodes-button href="${safeHref(action.href)}" ${secondary}
      >${action.label}</grantcodes-button
    >`;
  }

  updated() {
    super.updated();
    restoreNested(this);
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const actions = this.actions ?? [];
    return html`
      <section class="section">
        <div class="container">
          <h2 class="title">${this.heading}</h2>
          ${this.text ? html`<p class="lead">${this.text}</p>` : nothing}
          ${actions.length ? html`<div class="actions">${actions.map((a, i) => this.renderAction(a, i))}</div>` : nothing}
        </div>
      </section>
    `;
  }
}
