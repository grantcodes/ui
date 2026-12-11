import { html, LitElement } from 'lit';
import dividerStyles from './divider.css' with { type: 'css' };

/**
 * Decorative divider in the theme's signature shape: a squiggle, a rule with a diamond (grantina) or a plain line (wireframe). It has no content, so assistive technology skips it.
 */
export class GrantCodesDivider extends LitElement {
  static styles = [dividerStyles];

  render() {
    return html``;
  }
}
