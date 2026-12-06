import { strict as assert } from 'node:assert';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import { GrantCodesMap } from './map.js';
import './map-marker.js';

const { window } = globalThis as unknown as { window: Window & typeof globalThis };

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

class FakeMarker {
  element: HTMLElement;
  lngLat?: [number, number];
  constructor(options?: { element: HTMLElement }) {
    this.element = options?.element ?? document.createElement('div');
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
  constructor(options: Record<string, unknown> & { container: HTMLElement }) {
    this.options = options;
    FakeMap.instances.push(this);
    this.canvasContainer.append(this.canvas);
    options.container.append(this.canvasContainer);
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

async function showMap(element: GrantCodesMap) {
  near()?.callback([{ isIntersecting: true }]);
  await tick();
  await element.updateComplete;
  return FakeMap.instances.at(-1);
}

function marker(lat: string, lng: string, content = 'Pin') {
  const el = document.createElement('grantcodes-map-marker');
  el.setAttribute('lat', lat);
  el.setAttribute('lng', lng);
  el.innerHTML = `<button>${content}</button>`;
  return el;
}

describe('Map Component', () => {
  let element: GrantCodesMap;
  const originalLoader = GrantCodesMap.loadMapLibre;

  beforeEach(() => {
    FakeObserver.instances = [];
    FakeMap.instances = [];
    Object.assign(globalThis, {
      IntersectionObserver: FakeObserver,
      MutationObserver: window.MutationObserver,
    });
    GrantCodesMap.loadMapLibre = async () =>
      ({
        maplibregl: { Map: FakeMap, Marker: FakeMarker, AttributionControl: FakeAttributionControl },
        styles: new window.CSSStyleSheet(),
      }) as never;
  });

  afterEach(() => {
    cleanup(element);
    GrantCodesMap.loadMapLibre = originalLoader;
  });

  it('renders nothing without coordinates or markers', async () => {
    element = await fixture('grantcodes-map');
    assert.equal(element.shadowRoot?.querySelector('.map'), null);
    assert.equal(await showMap(element), undefined);
  });

  it('reserves the map height and renders the directions link', async () => {
    element = await fixture('grantcodes-map', {
      lat: '41.6',
      lng: '2.16',
      height: '10rem',
      'directions-url': 'https://example.com/directions',
    });
    const map = element.shadowRoot?.querySelector('.map');
    assert.match(map?.getAttribute('style') ?? '', /--map-height: 10rem/);
    assert.ok(element.shadowRoot?.querySelector('.map__canvas'));
    assert.equal(
      element.shadowRoot?.querySelector('.map__directions')?.getAttribute('href'),
      'https://example.com/directions',
    );
  });

  it('reflects cooperative-gestures as a boolean, off by default', async () => {
    element = await fixture('grantcodes-map', { lat: '1', lng: '2' });
    assert.equal(element.cooperativeGestures, false);
    element.setAttribute('cooperative-gestures', '');
    assert.equal(element.cooperativeGestures, true);
  });

  it('creates the map near the viewport with OSM tiles, compact attribution and options', async () => {
    element = await fixture('grantcodes-map', {
      lat: '41.6',
      lng: '2.16',
      zoom: 9,
      label: 'Granollers',
      cooperativeGestures: true,
    });
    assert.equal(FakeMap.instances.length, 0, 'MapLibre loads only once the map nears the viewport');
    const map = await showMap(element);
    assert.ok(map);
    assert.deepEqual(map.options.center, [2.16, 41.6]);
    assert.equal(map.options.zoom, 9);
    assert.equal(map.options.cooperativeGestures, true);
    assert.equal(map.options.attributionControl, false);
    const style = map.options.style as { sources: { osm: Record<string, unknown> } };
    assert.deepEqual(style.sources.osm.tiles, ['https://tile.openstreetmap.org/{z}/{x}/{y}.png']);
    assert.equal(style.sources.osm.tileSize, 256);
    assert.equal(style.sources.osm.maxzoom, 19);
    assert.match(String(style.sources.osm.attribution), /openstreetmap\.org\/copyright/);
    assert.deepEqual((map.controls[0] as FakeAttributionControl).options, { compact: true });
    assert.equal(map.canvas.getAttribute('aria-label'), 'Granollers');
    assert.equal(map.canvasContainer.querySelectorAll('div').length, 1, 'default marker');
  });

  it('passes cooperative gestures through when the property changes', async () => {
    element = await fixture('grantcodes-map', { lat: '1', lng: '2' });
    const map = await showMap(element);
    assert.equal(map?.options.cooperativeGestures, false);
    element.cooperativeGestures = true;
    await element.updateComplete;
    assert.deepEqual(map?.calls.at(-1), ['cooperativeGestures', true]);
  });

  it('eases to a new centre and zoom', async () => {
    element = await fixture('grantcodes-map', { lat: '1', lng: '2' });
    const map = await showMap(element);
    element.lat = '3';
    element.zoom = 10;
    await element.updateComplete;
    assert.deepEqual(map?.calls.find(([name]) => name === 'easeTo'), [
      'easeTo',
      { center: [2, 3], zoom: 10 },
    ]);
  });

  it('removes the map when far off-screen and keeps the reserved height', async () => {
    element = await fixture('grantcodes-map', { lat: '1', lng: '2' });
    const map = await showMap(element);
    far()?.callback([{ isIntersecting: false }]);
    assert.deepEqual(map?.calls.at(-1), ['remove', null]);
    assert.ok(element.shadowRoot?.querySelector('.map__canvas'));
    await showMap(element);
    assert.equal(FakeMap.instances.length, 2, 'recreated when back near the viewport');
  });

  it('places each marker without moving it out of the light DOM', async () => {
    element = document.createElement('grantcodes-map') as GrantCodesMap;
    element.append(marker('41', '2', 'A'), marker('42', '3', 'B'));
    document.body.append(element);
    await element.updateComplete;
    const map = await showMap(element);
    assert.ok(map);
    assert.equal(element.children.length, 2, 'markers stay light-DOM children');
    const slots = [...map.canvasContainer.querySelectorAll('slot')];
    assert.equal(slots.length, 2, 'one slot per marker, no default marker');
    assert.ok(slots.every((slot, i) => slot.assignedElements()[0] === element.children[i]));
    assert.equal(slots[0]?.parentElement?.getAttribute('role'), 'presentation');
    assert.equal(slots[0]?.parentElement?.hasAttribute('aria-label'), false);
  });

  it('fits the map to its markers, capped at zoom 12, and re-fits when they change', async () => {
    element = document.createElement('grantcodes-map') as GrantCodesMap;
    element.append(marker('41', '2'), marker('43', '-1'));
    document.body.append(element);
    await element.updateComplete;
    const map = await showMap(element);
    assert.deepEqual(map?.options.bounds, [
      [-1, 41],
      [2, 43],
    ]);
    assert.deepEqual(map?.options.fitBoundsOptions, { padding: 48, maxZoom: 12 });

    element.append(marker('45', '5'));
    await tick();
    assert.deepEqual(map?.calls.at(-1), [
      'fitBounds',
      [
        [-1, 41],
        [5, 45],
      ],
      { padding: 48, maxZoom: 12 },
    ]);

    element.lastElementChild?.remove();
    await tick();
    assert.equal(map?.canvasContainer.querySelectorAll('slot').length, 2);
  });

  it('moves a marker when its coordinates change', async () => {
    element = document.createElement('grantcodes-map') as GrantCodesMap;
    const pin = marker('41', '2');
    element.append(pin);
    document.body.append(element);
    await element.updateComplete;
    await showMap(element);
    pin.setAttribute('lat', '50');
    await tick();
    const placed = [...(element as unknown as { placed: Map<Element, FakeMarker> }).placed.values()];
    assert.deepEqual(placed[0]?.lngLat, [2, 50]);
  });
});
