import { html, LitElement } from 'lit';
import cropStyles from './crop.css' with { type: 'css' };

/**
 * Crops slotted media to the signature blob shape (`--g-crop-radius`, `--g-crop-aspect-ratio`).
 *
 * @slot - An image, picture or video. Give it alt text when it carries meaning.
 */
export class GrantCodesCrop extends LitElement {
  static styles = [cropStyles];

  render() {
    return html`<slot></slot>`;
  }
}
