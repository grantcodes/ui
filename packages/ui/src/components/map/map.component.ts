import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import type { FitBoundsOptions, LngLatBoundsLike, Map as MapLibreMap, Marker, StyleSpecification } from 'maplibre-gl';

type MapLibreBundle = typeof import('./maplibre.js');
type LngLat = [lng: number, lat: number];
type MarkerElement = HTMLElement & { lat?: unknown; lng?: unknown };

export interface MapMarker {
  lat: number;
  lng: number;
  /** Names the marker and shows in a popup when it is clicked. */
  label?: string;
}

const OSM_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      maxzoom: 19,
      attribution:
        '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>',
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
};

const FIT_OPTIONS: FitBoundsOptions = { padding: 48, maxZoom: 12 };
const ATTRIBUTION_COLLAPSE_MS = 5000;

function toLngLat(lat: unknown, lng: unknown): LngLat | undefined {
  const latitude = Number.parseFloat(String(lat));
  const longitude = Number.parseFloat(String(lng));
  return Number.isFinite(latitude) && Number.isFinite(longitude) ? [longitude, latitude] : undefined;
}

/** `[[west, south], [east, north]]` around the given points. */
function boundsOf(points: LngLat[]): [LngLat, LngLat] | undefined {
  if (points.length === 0) return undefined;
  const lngs = points.map(([lng]) => lng);
  const lats = points.map(([, lat]) => lat);
  return [
    [Math.min(...lngs), Math.min(...lats)],
    [Math.max(...lngs), Math.max(...lats)],
  ];
}

/**
 * An OpenStreetMap map rendered with MapLibre, created only while the element is near the
 * viewport.
 *
 * ```html
 * <grantcodes-map label="Our office" markers='[{"lat":41.39,"lng":2.17,"label":"Office"}]'></grantcodes-map>
 * ```
 *
 * Two kinds of marker, which can be mixed:
 * - `markers`: MapLibre's standard pin at each point. A `label` names the pin and opens as a text
 *   popup when it is clicked.
 * - `grantcodes-map-marker` children: your own markup (an avatar button, a popover) at each point.
 *
 * Without `lat`/`lng` the view fits both kinds; with `lat`/`lng` and no markers of either kind, a
 * standard pin marks the centre; with neither it renders nothing.
 *
 * @displayName Map
 * @status beta
 * @slot - `grantcodes-map-marker` elements, placed at their `lat`/`lng`.
 * @cssprop [--g-map-filter] - Filter on the map tiles, dimmed by default in dark mode.
 * @cssprop [--g-map-height=21rem] - Height of the map; the `height` property sets it.
 */
export class GrantCodesMap extends Elena(HTMLElement) {
  static tagName = 'grantcodes-map';
  static props: (string | ElenaPropObject)[] = [
    'lat',
    'lng',
    'zoom',
    'label',
    'directions',
    'height',
    'cooperative',
    { name: 'markers', reflect: false },
  ];

  /** @internal Loads MapLibre on demand; replaced in tests. */
  // Typed `unknown` so the published declarations don't pull in MapLibre's types.
  static loadMapLibre = (): Promise<unknown> => import('./maplibre.js');

  /**
   * Latitude of the map centre. Without `lat`/`lng`, the map fits its markers.
   * @property
   */
  lat = '';

  /**
   * Longitude of the map centre.
   * @property
   */
  lng = '';

  /**
   * Zoom level (1-19) when centred on `lat`/`lng`.
   * @property
   */
  zoom = 14;

  /**
   * Accessible name of the map.
   * @property
   */
  label = 'Map';

  /**
   * URL for a "Get directions" link below the map.
   * @property
   */
  directions = '';

  /**
   * Height of the map, as any CSS length.
   * @property
   */
  height = '';

  /**
   * Lets the page scroll over the map: Ctrl/⌘ + scroll zooms and touch needs two fingers.
   * @property
   */
  cooperative = false;

  /**
   * Places to mark with MapLibre's standard pin, as JSON in the attribute:
   * `[{"lat":41.39,"lng":2.17,"label":"Office"}]`. For your own markup, use `grantcodes-map-marker`.
   * @property
   */
  markers: MapMarker[] = [];

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  // Private so the published declarations don't pull in MapLibre's types.
  private _map?: MapLibreMap;

  private _maplibregl?: MapLibreBundle['maplibregl'];

  private _placed: Marker[] = [];

  /** @internal Marker tags the map has positioned. */
  _positioned = new Set<HTMLElement>();

  /** @internal */
  _loading = false;

  /** @internal */
  _nearViewport = false;

  /** @internal */
  _observers: { disconnect(): void }[] = [];

  /** @internal */
  _attributionTimer?: ReturnType<typeof setTimeout>;

  /** @internal Values the live map last applied, to update only what changed. */
  _applied: { center?: string; pins?: string; points?: string; label?: string; cooperative?: boolean } = {};

  connectedCallback() {
    // Elena's first render replaces the children, so the marker tags go back in after it.
    const elements = [...this.querySelectorAll<HTMLElement>(':scope > grantcodes-map-marker')];
    super.connectedCallback();
    const directions = this.querySelector(':scope > .directions');
    for (const element of elements) {
      if (element.parentNode !== this) this.insertBefore(element, directions);
    }
    const children = new MutationObserver((records) => {
      const relevant = ({ type, target }: MutationRecord) =>
        type === 'childList' ? target === this : target.parentNode === this;
      if (records.some(relevant)) this._refresh();
    });
    children.observe(this, { childList: true, subtree: true, attributeFilter: ['lat', 'lng'] });
    // The map is a WebGL context and browsers cap live ones (about 16), so only keep it near the viewport.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)?.isIntersecting) {
          this._nearViewport = true;
          void this._createMap();
        }
      },
      { rootMargin: '50%' },
    );
    const far = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)?.isIntersecting === false) this._destroyMap();
      },
      { rootMargin: '200%' },
    );
    near.observe(this);
    far.observe(this);
    this._observers = [near, far, children];
    this._refresh();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    for (const observer of this._observers) observer.disconnect();
    this._observers = [];
    this._destroyMap();
  }

  /** @internal */
  get _center(): LngLat | undefined {
    return toLngLat(this.lat, this.lng);
  }

  /** @internal Markers with valid coordinates. */
  get _markers() {
    return (Array.isArray(this.markers) ? this.markers : []).flatMap((marker) => {
      const position = toLngLat(marker?.lat, marker?.lng);
      return position ? [{ position, label: marker.label ?? '' }] : [];
    });
  }

  /** @internal `grantcodes-map-marker` children with valid coordinates. */
  get _elements() {
    return [...this.querySelectorAll<MarkerElement>(':scope > grantcodes-map-marker')].flatMap((element) => {
      // The property holds a value set before the tag reflects it; the attribute, one set before the tag loads.
      const position = toLngLat(
        element.lat ?? element.getAttribute('lat'),
        element.lng ?? element.getAttribute('lng'),
      );
      return position ? [{ element, position }] : [];
    });
  }

  /** @internal Every marked point, from `markers` and the marker tags. */
  get _points(): LngLat[] {
    return [...this._markers, ...this._elements].map(({ position }) => position);
  }

  /** @internal MapLibre's markers: `markers`, or one at the centre when nothing else marks the map. */
  get _pins() {
    const center = this._center;
    if (this._markers.length || !center || this._elements.length) return this._markers;
    return [{ position: center, label: '' }];
  }

  private get _bounds() {
    return boundsOf(this._points) as LngLatBoundsLike | undefined;
  }

  /** @internal */
  _setState(state: string, on: boolean) {
    try {
      if (on) this._internals?.states.add(state);
      else this._internals?.states.delete(state);
    } catch {
      // happy-dom has no CustomStateSet.
    }
  }

  updated() {
    super.updated();
    if (this.height) this.style.setProperty('--g-map-height', this.height);
    else this.style.removeProperty('--g-map-height');
    const directions = this.querySelector<HTMLElement>(':scope > .directions');
    if (directions) directions.hidden = !this.directions;
    this._refresh();
  }

  /** @internal Brings the map up to date with the props and the marker tags. */
  _refresh() {
    this._setState('empty', !this._center && this._points.length === 0);
    // After the marker tags, which the page may append later, to keep them before it in tab order.
    const directions = this.querySelector(':scope > .directions');
    if (directions?.nextElementSibling) this.append(directions);

    if (!this._map) {
      if (this._nearViewport) void this._createMap();
      return;
    }
    this._sync();
  }

  /** @internal Applies changed props to the live map. */
  _sync() {
    const map = this._map;
    if (!map) return;
    const applied = this._applied;
    if (applied.cooperative !== this.cooperative) {
      if (this.cooperative) map.cooperativeGestures.enable();
      else map.cooperativeGestures.disable();
      applied.cooperative = this.cooperative;
    }
    if (applied.label !== this.label) {
      map.getCanvas().setAttribute('aria-label', this.label);
      applied.label = this.label;
    }
    const pins = JSON.stringify(this._pins);
    if (applied.pins !== pins) {
      this._placeMarkers();
      applied.pins = pins;
    }
    this._positionElements();
    const points = JSON.stringify(this._points);
    const center = JSON.stringify([this._center, this.zoom]);
    const pointsChanged = applied.points !== points;
    applied.points = points;
    if (applied.center !== center || pointsChanged) {
      const position = this._center;
      const bounds = this._bounds;
      if (position && applied.center !== center) map.easeTo({ center: position, zoom: this.zoom });
      else if (!position && bounds) map.fitBounds(bounds, FIT_OPTIONS);
      applied.center = center;
    }
  }

  /** @internal Replaces the markers, or shows MapLibre's own at the centre when there are none. */
  _placeMarkers() {
    const { _map: map, _maplibregl: maplibregl } = this;
    if (!map || !maplibregl) return;
    for (const marker of this._placed) marker.remove();
    this._placed = this._pins.map(({ position, label }) => {
      const marker = new maplibregl.Marker().setLngLat(position).addTo(map);
      if (label) {
        marker.setPopup(new maplibregl.Popup({ offset: 24 }).setText(label));
        marker.getElement().setAttribute('aria-label', label);
      }
      return marker;
    });
  }

  /** @internal Moves each marker tag to its point on the map, and releases former ones. */
  _positionElements = (event?: { type: string }) => {
    const map = this._map;
    if (!map) return;
    const positioned = new Set<HTMLElement>();
    for (const { element, position } of this._elements) {
      const { x, y } = map.project(position);
      // Rounded except mid-move, as MapLibre's markers are: sharp at rest, smooth while zooming.
      const round = event?.type !== 'move';
      element.style.translate = round ? `${Math.round(x)}px ${Math.round(y)}px` : `${x}px ${y}px`;
      positioned.add(element);
    }
    for (const element of this._positioned) {
      if (!positioned.has(element)) element.style.removeProperty('translate');
    }
    this._positioned = positioned;
  };

  /** @internal */
  async _createMap() {
    if (this._map || this._loading) return;
    if (!this._center && this._points.length === 0) return;
    this._loading = true;
    let bundle: MapLibreBundle;
    try {
      // SAFETY: loadMapLibre resolves to ./maplibre.js (or a test double with the same shape).
      bundle = (await (this.constructor as typeof GrantCodesMap).loadMapLibre()) as MapLibreBundle;
    } finally {
      this._loading = false;
    }
    const container = this.querySelector<HTMLElement>(':scope > .canvas');
    if (this._map || !this._nearViewport || !this.isConnected || !container) return;

    const { maplibregl } = bundle;
    const center = this._center;
    const map = new maplibregl.Map({
      container,
      style: OSM_STYLE,
      center: center ?? [0, 0],
      zoom: this.zoom,
      bounds: center ? undefined : this._bounds,
      fitBoundsOptions: FIT_OPTIONS,
      cooperativeGestures: this.cooperative,
      attributionControl: false,
    });
    map.addControl(new maplibregl.AttributionControl({ compact: true }));
    this._map = map;
    this._maplibregl = maplibregl;
    // The constructor already applied these.
    this._applied = {
      cooperative: this.cooperative,
      center: JSON.stringify([center, this.zoom]),
      points: JSON.stringify(this._points),
    };
    map.on('move', this._positionElements);
    map.on('moveend', this._positionElements);
    this._setState('live', true);
    this._sync();

    // The OSM licence needs the attribution shown; it may collapse once the user interacts or after a few seconds.
    const collapse = () => {
      clearTimeout(this._attributionTimer);
      container.querySelector('.maplibregl-compact-show')?.classList.remove('maplibregl-compact-show');
    };
    this._attributionTimer = setTimeout(collapse, ATTRIBUTION_COLLAPSE_MS);
    for (const type of ['pointerdown', 'wheel', 'keydown']) {
      map.getCanvasContainer().addEventListener(type, collapse, { once: true });
    }
  }

  /** @internal */
  _destroyMap() {
    this._nearViewport = false;
    if (!this._map) return;
    clearTimeout(this._attributionTimer);
    this._map.remove();
    this._map = undefined;
    this._placed = [];
    this._applied = {};
    this._setState('live', false);
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  // One flat template, so updates patch the link in place and never touch MapLibre's DOM in .canvas.
  render() {
    return html`<div class="canvas"></div><a class="directions" href="${this.directions}" target="_blank" rel="noopener noreferrer">Get directions</a>`;
  }
}
