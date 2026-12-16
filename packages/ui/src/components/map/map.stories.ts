import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesPopover } from '../popover/popover.component.js';
import type { GrantCodesMap } from './map.component.js';
import './map.js';
import '../avatar/avatar.js';
import '../card/card.js';
import '../popover/popover.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-map');

type StoryArgs = Partial<GrantCodesMap>;

const meta = {
  title: 'Components/Map',
  component: 'grantcodes-map',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-map
      lat=${props.lat || nothing}
      lng=${props.lng || nothing}
      zoom=${props.zoom ?? nothing}
      label=${props.label || nothing}
      directions=${props.directions || nothing}
      height=${props.height || nothing}
      ?cooperative=${props.cooperative}
      .markers=${props.markers ?? []}
    ></grantcodes-map>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

/** A location in Granollers, Catalonia, with MapLibre's marker at the centre. */
export const Default = {
  args: {
    lat: '41.648747',
    lng: '2.161975',
    zoom: 14,
    label: 'Granollers, Catalonia',
  },
};

/** A "Get directions" link below the map. */
export const WithDirections = {
  args: {
    ...Default.args,
    directions: 'https://maps.google.com/?q=41.648747,2.161975',
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const link = await waitFor(() => {
      const element = canvasElement.querySelector<HTMLAnchorElement>('a.directions');
      expect(element).toBeVisible();
      return element;
    });
    await expect(link).toHaveAttribute('href', 'https://maps.google.com/?q=41.648747,2.161975');
  },
};

export const CustomHeight = {
  args: {
    lat: '48.8566',
    lng: '2.3522',
    zoom: 12,
    label: 'Paris, France',
    height: '600px',
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const map = canvasElement.querySelector('grantcodes-map')!;
    await waitFor(() => expect(map.getBoundingClientRect().height).toBeGreaterThanOrEqual(600));
  },
};

/** Inside a card the map runs edge to edge and drops its own border and radius. */
export const InCard = {
  render: () => html`
    <grantcodes-card style="max-inline-size: 480px;">
      <p>Checked in at Granollers.</p>
      <grantcodes-map lat="41.6083" lng="2.2875" zoom="15" label="Map of Granollers" height="14rem"></grantcodes-map>
    </grantcodes-card>
  `,
};

/** `cooperative` lets the page scroll over the map: Ctrl/⌘ + scroll zooms, and touch needs two fingers. */
export const CooperativeGestures = {
  render: () => html`
    <p style="max-inline-size: 40rem;">Scroll the page over the map; hold Ctrl or ⌘ to zoom it.</p>
    <grantcodes-map lat="41.648747" lng="2.161975" label="Granollers, Catalonia" cooperative></grantcodes-map>
    <div style="block-size: 100vh;"></div>
  `,
};

const checkins = [
  { label: 'Ada Lovelace checked in at Granollers', lat: 41.6083, lng: 2.2875 },
  { label: 'Grace Hopper checked in at Barcelona', lat: 41.3874, lng: 2.1686 },
  { label: 'Alan Turing checked in at Girona', lat: 41.9794, lng: 2.8214 },
  { label: 'Katherine Johnson checked in at Vic', lat: 41.9301, lng: 2.2549 },
  { label: 'Margaret Hamilton checked in at Sitges', lat: 41.2371, lng: 1.8059 },
  { label: 'Tim Berners-Lee checked in at Tarragona', lat: 41.1189, lng: 1.2445 },
];

/** Without `lat`/`lng` the map fits its `markers`. A marker's label names it and opens in a popup on click. */
export const Markers = {
  args: { label: 'Recent check-ins', height: '28rem', markers: checkins },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('.maplibregl-marker')).toHaveLength(6), { timeout: 10000 });
    await expect(canvasElement.querySelector('.maplibregl-marker')).toHaveAttribute('aria-label', checkins[0]!.label);
  },
};

const people = [
  { name: 'Ada Lovelace', place: 'Granollers', lat: 41.6083, lng: 2.2875 },
  { name: 'Grace Hopper', place: 'Barcelona', lat: 41.3874, lng: 2.1686 },
  { name: 'Alan Turing', place: 'Girona', lat: 41.9794, lng: 2.8214 },
];

/**
 * `grantcodes-map-marker` children hold your own markup, placed at their `lat`/`lng`: here an
 * avatar button that opens a popover. They stay in the page's tab order, after the map.
 */
export const CustomMarkers = {
  render: () => html`
    <grantcodes-map label="Recent check-ins" height="24rem">
      ${people.map(
        ({ name, place, lat, lng }) => html`
          <grantcodes-map-marker lat=${lat} lng=${lng}>
            <grantcodes-popover>
              <button
                slot="trigger"
                type="button"
                aria-label="Check-in by ${name}"
                style="padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer;"
              >
                <grantcodes-avatar name=${name} size="small"></grantcodes-avatar>
              </button>
              <div slot="panel">
                <strong>${name}</strong>
                <p>Checked in at ${place}.</p>
              </div>
            </grantcodes-popover>
          </grantcodes-map-marker>
        `,
      )}
    </grantcodes-map>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const map = canvasElement.querySelector<GrantCodesMap>('grantcodes-map')!;
    const markers = [...map.querySelectorAll<HTMLElement>(':scope > grantcodes-map-marker')];
    await expect(markers).toHaveLength(3);
    await waitFor(() => expect(markers[0]).toBeVisible(), { timeout: 10000 });
    const canvas = map.querySelector('.canvas')!.getBoundingClientRect();
    for (const marker of markers) {
      const { x, y } = marker.getBoundingClientRect();
      await expect(x).toBeGreaterThan(canvas.left);
      await expect(y).toBeGreaterThan(canvas.top);
    }

    const buttons = markers.map((marker) => marker.querySelector('button')!);
    buttons[0]!.focus();
    await userEvent.tab();
    await expect(document.activeElement).toBe(buttons[1]);
    // Focusing a marker never scrolls the map's contents.
    await expect(map.scrollTop).toBe(0);

    await userEvent.click(buttons[1]!);
    const popover = markers[1]!.querySelector<GrantCodesPopover>('grantcodes-popover')!;
    await waitFor(() => expect(popover.open).toBe(true));
    // The panel is in the top layer, so the map does not clip it.
    const panel = popover.panel!.getBoundingClientRect();
    const hit = document.elementFromPoint(panel.left + panel.width / 2, panel.top + panel.height / 2);
    await expect(popover.panel!.contains(hit)).toBe(true);
    popover.panel!.hidePopover();
  },
};

/** In the dark colour scheme `--g-map-filter` dims the tiles only; markers keep their colours. */
export const Dark = {
  render: () => html`
    <div class="dark" style="padding: 1rem; background: var(--g-color-background-subtle);">
      <grantcodes-map
        label="Granollers, Catalonia"
        markers='[{"lat":41.648747,"lng":2.161975,"label":"Ada Lovelace"}]'
      ></grantcodes-map>
    </div>
  `,
};
