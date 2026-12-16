import { strict as assert } from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import { GrantCodesMap, type GrantCodesMapMarker } from './map.js';


class FakeObserver {
  static instances: FakeObserver[] = [];
  callback: (entries: { isIntersecting: boolean }[]) => void;
  options: { rootMargin: string };
  constructor(
    callback: (entries: { isIntersecting: boolean }[]) => void,
    options: { rootMargin: string },
  ) {
    this.callback = callback;
    this.options = options;
    FakeObserver.instances.push(this);
  }
  observe() {}
  disconnect() {}
}

class FakePopup {
  text = '';
  setText(text: string) {
    this.text = text;
    return this;
  }
}

class FakeMarker {
  element: HTMLElement;
  lngLat?: [number, number];
  popup?: FakePopup;
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'maplibregl-marker';
  }
  getElement() {
    return this.element;
  }
  setPopup(popup: FakePopup) {
    this.popup = popup;
    return this;
  }
  setLngLat(lngLat: [number, number]) {
    this.lngLat = lngLat;
    return this;
  }
  addTo(map: FakeMap) {
    map.canvasContainer.append(this.element);
    return this;
  }
  remove() {
    this.element.remove();
  }
}

class FakeMap {
  static instances: FakeMap[] = [];
  calls: [string, unknown, unknown?][] = [];
  canvas = document.createElement('canvas');
  canvasContainer = document.createElement('div');
  controls: unknown[] = [];
  cooperativeGestures = {
    enable: () => this.calls.push(['cooperativeGestures', true]),
    disable: () => this.calls.push(['cooperativeGestures', false]),
  };
  options: Record<string, unknown> & { container: HTMLElement };
  listeners: Record<string, ((event: { type: string }) => void)[]> = {};
  /** Offsets every projected point, as if the map moved. */
  shift = 0;
  constructor(options: Record<string, unknown> & { container: HTMLElement }) {
    this.options = options;
    FakeMap.instances.push(this);
    this.canvasContainer.append(this.canvas);
    options.container.append(this.canvasContainer);
  }
  on(type: string, listener: (event: { type: string }) => void) {
    this.listeners[type] = [...(this.listeners[type] ?? []), listener];
  }
  emit(type: string) {
    for (const listener of this.listeners[type] ?? []) listener({ type });
  }
  project([lng, lat]: [number, number]) {
    return { x: lng * 10 + this.shift, y: lat * 10 };
  }
  addControl(control: unknown) {
    this.controls.push(control);
  }
  getCanvas() {
    return this.canvas;
  }
  getCanvasContainer() {
    return this.canvasContainer;
  }
  easeTo(options: unknown) {
    this.calls.push(['easeTo', options]);
  }
  fitBounds(bounds: unknown, options: unknown) {
    this.calls.push(['fitBounds', bounds, options]);
  }
  remove() {
    this.calls.push(['remove', null]);
    this.canvasContainer.remove();
  }
}

class FakeAttributionControl {
  options: unknown;
  constructor(options: unknown) {
    this.options = options;
  }
}

const near = () => FakeObserver.instances.find((o) => o.options.rootMargin === '50%');
const far = () => FakeObserver.instances.find((o) => o.options.rootMargin === '200%');
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

async function showMap() {
  near()?.callback([{ isIntersecting: true }]);
  await tick();
  return FakeMap.instances.at(-1);
}

function mount(attributes: Record<string, string>) {
  const element = document.createElement('grantcodes-map') as GrantCodesMap;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  document.body.append(element);
  return element;
}

function markerElement(lat: number, lng: number) {
  const marker = document.createElement('grantcodes-map-marker') as GrantCodesMapMarker;
  marker.setAttribute('lat', String(lat));
  marker.setAttribute('lng', String(lng));
  marker.append(document.createElement('button'));
  return marker;
}

const markers = (...points: [number, number, string?][]) =>
  JSON.stringify(points.map(([lat, lng, label]) => ({ lat, lng, label })));

describe('grantcodes-map', () => {
  let element: GrantCodesMap;
  const originalLoader = GrantCodesMap.loadMapLibre;

  beforeEach(() => {
    FakeObserver.instances = [];
    FakeMap.instances = [];
    Object.assign(globalThis, { IntersectionObserver: FakeObserver });
    GrantCodesMap.loadMapLibre = async () =>
      ({
        maplibregl: { Map: FakeMap, Marker: FakeMarker, Popup: FakePopup, AttributionControl: FakeAttributionControl },
      }) as never;
  });

  afterEach(() => {
    cleanup(element);
    GrantCodesMap.loadMapLibre = originalLoader;
  });

  it('renders the canvas and a hidden directions link until directions is set', async () => {
    element = mount({ lat: '41.6', lng: '2.2' });
    const link = element.querySelector<HTMLAnchorElement>('.directions');
    assert.ok(element.querySelector('.canvas'));
    assert.equal(link?.hidden, true);
    element.directions = 'https://maps.example/?q=1';
    await tick();
    assert.equal(link?.hidden, false);
    assert.equal(link?.getAttribute('href'), 'https://maps.example/?q=1');
    assert.equal(link?.getAttribute('rel'), 'noopener noreferrer');
  });

  it('sets the height as a custom property', () => {
    element = mount({ lat: '41.6', lng: '2.2', height: '30rem' });
    assert.equal(element.style.getPropertyValue('--g-map-height'), '30rem');
  });

  it('creates the map near the viewport with OSM tiles, compact attribution and options', async () => {
    element = mount({ lat: '41.6', lng: '2.2', zoom: '9', label: 'Office', cooperative: '' });
    assert.equal(FakeMap.instances.length, 0);
    const map = await showMap();
    assert.ok(map);
    assert.equal(map.options.container, element.querySelector('.canvas'));
    assert.deepEqual(map.options.center, [2.2, 41.6]);
    assert.equal(map.options.zoom, 9);
    assert.equal(map.options.cooperativeGestures, true);
    assert.equal(map.options.attributionControl, false);
    assert.deepEqual((map.controls[0] as FakeAttributionControl).options, { compact: true });
    assert.equal(map.canvas.getAttribute('aria-label'), 'Office');
    // MapLibre's own marker marks the centre when there are no markers.
    assert.equal(map.canvasContainer.querySelectorAll('.maplibregl-marker').length, 1);
  });

  it('keeps the map when the element re-renders', async () => {
    element = mount({ lat: '41.6', lng: '2.2' });
    const map = await showMap();
    element.directions = 'https://maps.example/';
    element.label = 'Changed';
    await tick();
    assert.ok(map?.canvasContainer.isConnected);
    assert.equal(map?.canvas.getAttribute('aria-label'), 'Changed');
  });

  it('applies cooperative gestures and a new centre to the live map', async () => {
    element = mount({ lat: '41.6', lng: '2.2' });
    const map = await showMap();
    element.cooperative = true;
    element.lat = '40';
    await tick();
    assert.deepEqual(map?.calls, [
      ['cooperativeGestures', true],
      ['easeTo', { center: [2.2, 40], zoom: 14 }],
    ]);
  });

  it('removes the map when far off-screen', async () => {
    element = mount({ lat: '41.6', lng: '2.2' });
    const map = await showMap();
    far()?.callback([{ isIntersecting: false }]);
    assert.deepEqual(map?.calls.at(-1), ['remove', null]);
    assert.ok(element.querySelector('.canvas'));
  });

  it('places labelled markers with popups and fits them, capped at zoom 12', async () => {
    element = mount({ markers: markers([41, 2, 'Office'], [42, 3]) });
    const map = await showMap();
    const placed = [...(map?.canvasContainer.querySelectorAll('.maplibregl-marker') ?? [])];
    assert.equal(placed.length, 2);
    assert.equal(placed[0]?.getAttribute('aria-label'), 'Office');
    assert.equal(placed[1]?.hasAttribute('aria-label'), false);
    assert.deepEqual(map?.options.bounds, [
      [2, 41],
      [3, 42],
    ]);
    assert.deepEqual(map?.options.fitBoundsOptions, { padding: 48, maxZoom: 12 });

    element.markers = [{ lat: 10, lng: 20 }];
    await tick();
    assert.equal(map?.canvasContainer.querySelectorAll('.maplibregl-marker').length, 1);
    assert.deepEqual(map?.calls.at(-1), [
      'fitBounds',
      [
        [20, 10],
        [20, 10],
      ],
      { padding: 48, maxZoom: 12 },
    ]);
  });

  it('keeps markers written before it renders and places them over the map', async () => {
    element = document.createElement('grantcodes-map') as GrantCodesMap;
    // Set as properties before connecting, as React does.
    const first = document.createElement('grantcodes-map-marker') as GrantCodesMapMarker;
    first.lat = 41;
    first.lng = 2;
    const second = markerElement(42.05, 3.04);
    element.append(first, second);
    document.body.append(element);
    assert.deepEqual(
      [...element.children].map((child) => child.className || child.localName),
      ['canvas', 'grantcodes-map-marker', 'grantcodes-map-marker', 'directions'],
    );
    const map = await showMap();
    assert.deepEqual(map?.options.bounds, [
      [2, 41],
      [3.04, 42.05],
    ]);
    assert.equal(first.style.translate, '20px 410px');
    assert.equal(second.style.translate, '30px 421px');
    assert.equal(first.parentNode, element);
    // The tags mark the map, so MapLibre adds no marker of its own.
    assert.equal(map?.canvasContainer.querySelectorAll('.maplibregl-marker').length, 0);

    map!.shift = 0.4;
    map?.emit('move');
    assert.equal(first.style.translate, '20.4px 410px');
    map?.emit('moveend');
    assert.equal(first.style.translate, '20px 410px');
  });

  it('follows markers as the page adds, moves and removes them', async () => {
    element = mount({});
    const first = markerElement(41, 2);
    element.append(first);
    const map = await showMap();
    assert.ok(map);
    assert.equal(first.style.translate, '20px 410px');

    const second = markerElement(43, 4);
    element.append(second);
    await tick();
    assert.equal(second.style.translate, '40px 430px');
    assert.equal(element.lastElementChild?.className, 'directions');
    assert.deepEqual(map.calls.at(-1), [
      'fitBounds',
      [
        [2, 41],
        [4, 43],
      ],
      { padding: 48, maxZoom: 12 },
    ]);

    second.lat = 44;
    await tick();
    assert.equal(second.style.translate, '40px 440px');

    second.remove();
    first.removeAttribute('lat');
    await tick();
    assert.equal(first.style.translate, '');
    assert.equal(FakeMap.instances.length, 1);
  });

  it('keeps the centre marker off a centred map that has marker tags', async () => {
    element = mount({ lat: '41.6', lng: '2.2' });
    element.append(markerElement(41.6, 2.2));
    const map = await showMap();
    assert.equal(map?.canvasContainer.querySelectorAll('.maplibregl-marker').length, 0);
    assert.equal(map?.calls.some(([name]) => name === 'fitBounds'), false);
  });

  it('skips markers without valid coordinates and waits for any location', async () => {
    element = mount({ markers: '[{"lat":"x","lng":2}]' });
    await showMap();
    assert.equal(FakeMap.instances.length, 0);
  });
});
