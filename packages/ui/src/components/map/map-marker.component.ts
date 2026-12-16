import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

/**
 * Your own markup shown on a grantcodes-map at `lat`/`lng`, centred on the point and kept there
 * as the map moves. It stays your element, so its styles, event handlers and controls (a
 * `grantcodes-popover`, say) keep working; give it a control with an accessible name. It has no
 * look of its own: for MapLibre's standard pin, use the map's `markers` instead.
 *
 * ```html
 * <grantcodes-map label="Check-ins">
 *   <grantcodes-map-marker lat="41.39" lng="2.17">
 *     <button type="button" aria-label="Ada in Barcelona">…</button>
 *   </grantcodes-map-marker>
 * </grantcodes-map>
 * ```
 *
 * @displayName Map marker
 * @status beta
 * @slot - The marker's content. Set the tag's `transform` to move the anchor from the centre.
 */
export class GrantCodesMapMarker extends Elena(HTMLElement) {
  static tagName = 'grantcodes-map-marker';
  static props: (string | ElenaPropObject)[] = ['lat', 'lng'];

  /**
   * Latitude of the point.
   * @property
   */
  lat: number | string = '';

  /**
   * Longitude of the point.
   * @property
   */
  lng: number | string = '';
}
