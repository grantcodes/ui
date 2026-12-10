import { html, LitElement } from 'lit';
import cropStyles from './crop.css' with { type: 'css' };

/**
 * Crops slotted media to the theme's signature shape: a blob, an arch, a map pin or a rounded rectangle.
 *
 * @slot - An image, picture or video. Give it alt text when it carries meaning.
 */
export class GrantCodesCrop extends LitElement {
  static styles = [cropStyles];

  render() {
    return html`<slot></slot>`;
  }
}
