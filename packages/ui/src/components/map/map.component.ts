import { html, LitElement, nothing, type PropertyValues } from 'lit';
import type {
  FitBoundsOptions,
  LngLatBoundsLike,
  Map as MapLibreMap,
  Marker,
  StyleSpecification,
} from 'maplibre-gl';
import cardBleedStyles from '../../lib/styles/card-bleed.css' with { type: 'css' };
import mapStyles from './map.css' with { type: 'css' };

type MapLibreBundle = typeof import('./maplibre.js');
type LngLat = [lng: number, lat: number];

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

function toLngLat(latText: string | null, lngText: string | null): LngLat | undefined {
  const lat = Number.parseFloat(latText ?? '');
  const lng = Number.parseFloat(lngText ?? '');
  return Number.isFinite(lat) && Number.isFinite(lng) ? [lng, lat] : undefined;
}

function readLngLat(element: Element): LngLat | undefined {
  return toLngLat(element.getAttribute('lat'), element.getAttribute('lng'));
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
 * An OpenStreetMap map rendered with MapLibre, created only while the element is near the viewport.
 * @slot - `grantcodes-map-marker` elements, placed at their coordinates.
 */
export class GrantCodesMap extends LitElement {
  declare 'directions-url': string;
  declare cooperativeGestures: boolean;
  declare height: string;
  declare label: string;
  declare lat: string;
  declare lng: string;
  declare zoom: number;

  static styles = [mapStyles, cardBleedStyles];

  // Markers stay in the light DOM and are assigned to a slot inside each MapLibre marker.
  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    slotAssignment: 'manual',
  };

  /** @internal Loads MapLibre on demand; replaced in tests. */
  // Typed `unknown` so the published declarations don't pull in MapLibre's types.
  static loadMapLibre = (): Promise<unknown> => import('./maplibre.js');

  static properties = {
    /**
     * Latitude coordinate of the map centre. Without `lat`/`lng`, the map fits its markers.
     * @type {string}
     */
    lat: { type: String },
    /**
     * Longitude coordinate of the map centre.
     * @type {string}
     */
    lng: { type: String },
    /**
     * Map zoom level (1-19).
     * @type {number}
     */
    zoom: { type: Number },
    /**
     * Accessible name of the map region.
     * @type {string}
     */
    label: { type: String },
    /**
     * URL for a "Get directions" link below the map.
     * @type {string}
     */
    'directions-url': { type: String, attribute: 'directions-url' },
    /**
     * Height of the map. Accepts any CSS length value.
     * @type {string}
     */
    height: { type: String },
    /**
     * Lets the page scroll over the map: Ctrl/⌘ + scroll zooms and touch needs two fingers.
     * @type {boolean}
     */
    cooperativeGestures: { type: Boolean, attribute: 'cooperative-gestures' },
  };

  private map?: MapLibreMap;
  private maplibregl?: MapLibreBundle['maplibregl'];
  private defaultMarker?: Marker;
  private placed = new Map<Element, Marker>();
  private markerCount = 0;
  private loading = false;
  private nearViewport = false;
  private observers: { disconnect(): void }[] = [];
  private attributionTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this.lat = '';
    this.lng = '';
    this.zoom = 14;
    this.label = 'Map';
    this['directions-url'] = '';
    this.height = '';
    this.cooperativeGestures = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.syncMarkers();
    const children = new MutationObserver(() => this.syncMarkers());
    children.observe(this, { childList: true, subtree: true, attributeFilter: ['lat', 'lng'] });
    // The map is a WebGL context and browsers cap live ones (about 16), so only keep it near the viewport.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)?.isIntersecting) {
          this.nearViewport = true;
          void this.createMap();
        }
      },
      { rootMargin: '50%' },
    );
    const far = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)?.isIntersecting === false) this.destroyMap();
      },
      { rootMargin: '200%' },
    );
    near.observe(this);
    far.observe(this);
    this.observers = [children, near, far];
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    for (const observer of this.observers) observer.disconnect();
    this.observers = [];
    this.destroyMap();
  }

  private get center(): LngLat | undefined {
    return toLngLat(this.lat, this.lng);
  }

  private get container() {
    return this.renderRoot.querySelector<HTMLElement>('.map__canvas');
  }

  private markerElements() {
    return [...this.children].filter((child) => child.localName === 'grantcodes-map-marker');
  }

  private markerBounds() {
    const points = this.markerElements()
      .map(readLngLat)
      .filter((point) => point !== undefined);
    return boundsOf(points) as LngLatBoundsLike | undefined;
  }

  private async createMap() {
    if (this.map || this.loading) return;
    this.loading = true;
    let bundle: MapLibreBundle;
    try {
      // SAFETY: loadMapLibre resolves to ./maplibre.js (or a test double with the same shape).
      bundle = (await (this.constructor as typeof GrantCodesMap).loadMapLibre()) as MapLibreBundle;
    } finally {
      this.loading = false;
    }
    await this.updateComplete;
    const container = this.container;
    if (this.map || !this.nearViewport || !this.isConnected || !container) return;

    const root = this.renderRoot as ShadowRoot;
    if (!root.adoptedStyleSheets.includes(bundle.styles)) {
      root.adoptedStyleSheets = [bundle.styles, ...root.adoptedStyleSheets];
    }

    const { maplibregl } = bundle;
    const center = this.center;
    const map = new maplibregl.Map({
      container,
      style: OSM_STYLE,
      center: center ?? [0, 0],
      zoom: this.zoom,
      bounds: center ? undefined : this.markerBounds(),
      fitBoundsOptions: FIT_OPTIONS,
      cooperativeGestures: this.cooperativeGestures,
      attributionControl: false,
    });
    map.addControl(new maplibregl.AttributionControl({ compact: true }));
    map.getCanvas().setAttribute('aria-label', this.label);
    this.map = map;
    this.maplibregl = maplibregl;

    // The OSM licence needs the attribution shown; it may collapse once the user interacts or after a few seconds.
    const collapse = () => {
      clearTimeout(this.attributionTimer);
      container
        .querySelector('.maplibregl-compact-show')
        ?.classList.remove('maplibregl-compact-show');
    };
    this.attributionTimer = setTimeout(collapse, ATTRIBUTION_COLLAPSE_MS);
    for (const type of ['pointerdown', 'wheel', 'keydown']) {
      map.getCanvasContainer().addEventListener(type, collapse, { once: true });
    }

    this.syncMarkers(false);
  }

  private destroyMap() {
    this.nearViewport = false;
    if (!this.map) return;
    clearTimeout(this.attributionTimer);
    this.map.remove();
    this.map = undefined;
    this.defaultMarker = undefined;
    this.placed.clear();
  }

  private syncMarkers(fit = true) {
    const elements = this.markerElements();
    if (elements.length !== this.markerCount) {
      this.markerCount = elements.length;
      this.requestUpdate();
    }
    const { map, maplibregl } = this;
    if (!map || !maplibregl) return;

    let changed = false;
    for (const [element, marker] of this.placed) {
      if (elements.includes(element) && readLngLat(element)) continue;
      marker.remove();
      this.placed.delete(element);
      changed = true;
    }
    for (const element of elements) {
      const position = readLngLat(element);
      if (!position) continue;
      const placed = this.placed.get(element);
      if (placed) {
        placed.setLngLat(position);
        continue;
      }
      const wrapper = document.createElement('div');
      // Stops MapLibre from making the wrapper a labelled button around interactive content.
      wrapper.setAttribute('role', 'presentation');
      wrapper.setAttribute('aria-label', '');
      const slot = wrapper.appendChild(document.createElement('slot'));
      const marker = new maplibregl.Marker({ element: wrapper }).setLngLat(position).addTo(map);
      wrapper.removeAttribute('aria-label');
      slot.assign(element);
      this.placed.set(element, marker);
      changed = true;
    }

    this.syncDefaultMarker(map, maplibregl);
    const bounds = this.center ? undefined : this.markerBounds();
    if (fit && changed && bounds) map.fitBounds(bounds, FIT_OPTIONS);
  }

  /** MapLibre's own marker at `lat`/`lng`, shown only while there are no custom markers. */
  private syncDefaultMarker(map: MapLibreMap, maplibregl: MapLibreBundle['maplibregl']) {
    const center = this.center;
    if (center && this.placed.size === 0) {
      this.defaultMarker ??= new maplibregl.Marker().setLngLat(center).addTo(map);
      this.defaultMarker.setLngLat(center);
      return;
    }
    this.defaultMarker?.remove();
    this.defaultMarker = undefined;
  }

  protected updated(changed: PropertyValues<this>) {
    const { map } = this;
    if (!map) {
      if (this.nearViewport) void this.createMap();
      return;
    }
    if (!this.container) {
      this.destroyMap();
      return;
    }
    if (changed.has('cooperativeGestures')) {
      if (this.cooperativeGestures) map.cooperativeGestures.enable();
      else map.cooperativeGestures.disable();
    }
    if (changed.has('label')) map.getCanvas().setAttribute('aria-label', this.label);
    if (changed.has('lat') || changed.has('lng') || changed.has('zoom')) {
      const center = this.center;
      if (center) map.easeTo({ center, zoom: this.zoom });
      else {
        const bounds = this.markerBounds();
        if (bounds) map.fitBounds(bounds, FIT_OPTIONS);
      }
      this.syncMarkers(false);
    }
  }

  render() {
    if (!this.center && this.markerCount === 0) return nothing;

    const heightStyle = this.height ? `--map-height: ${this.height}` : '';

    return html`
			<div class="map" style="${heightStyle}">
				<div class="map__canvas"></div>
				${
          this['directions-url']
            ? html`<a
								class="map__directions"
								href="${this['directions-url']}"
								target="_blank"
								rel="noopener noreferrer"
							>Get directions</a>`
            : nothing
        }
			</div>
		`;
  }
}
