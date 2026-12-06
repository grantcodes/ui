import { html, LitElement } from 'lit';
import markerStyles from './map-marker.css' with { type: 'css' };

/**
 * Content pinned at a coordinate on its parent `grantcodes-map`. It stays in the light DOM, so its content keeps its events.
 * @slot - The marker content, for example an avatar button.
 */
export class GrantCodesMapMarker extends LitElement {
  declare lat: string;
  declare lng: string;

  static styles = markerStyles;

  static properties = {
    /**
     * Latitude of the marker.
     * @type {string}
     */
    lat: { type: String, reflect: true },
    /**
     * Longitude of the marker.
     * @type {string}
     */
    lng: { type: String, reflect: true },
  };

  render() {
    return html`<slot></slot>`;
  }
}
