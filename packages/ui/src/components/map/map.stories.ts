import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesMap } from './map.component.js';
import './map.js';
import '../card/card.js';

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
