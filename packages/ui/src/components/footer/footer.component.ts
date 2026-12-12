import { LitElement } from 'lit';
import { html } from 'lit/static-html.js';
import footerStyles from './footer.css' with { type: 'css' };
import '../container/container.js';
// Until this component moves to Elena: light-DOM grantcodes-container styles do not reach its shadow root.
import containerStyles from '../container/container.css' with { type: 'css' };

export class GrantCodesFooter extends LitElement {
  declare columns: number;

  static styles = [footerStyles, containerStyles];

  static properties = {
    columns: { type: Number },
  };

  constructor() {
    super();

    /**
     * Number of columns in the footer
     * @type {number}
     */
    this.columns = 3;
  }

  render() {
    return html`
			<footer class="footer">
				<grantcodes-container>
					<div class="footer__columns" style="--footer-columns: ${this.columns}">
						<slot></slot>
					</div>

			
					<div class="footer__bottom">
						<slot name="bottom"></slot>
					</div>
				</grantcodes-container>
			</footer>
		`;
  }
}
