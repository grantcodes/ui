import { html, LitElement } from 'lit';
import shapeStyles from './shape.css' with { type: 'css' };

/**
 * Decorative background shape for the theme (blobs, map contours, or nothing). It fills its nearest positioned ancestor behind the content, so place it inside an element with `position: relative` and `isolation: isolate`, or in Hero's `background` slot.
 */
export class GrantCodesShape extends LitElement {
  static styles = [shapeStyles];

  render() {
    return html``;
  }
}
