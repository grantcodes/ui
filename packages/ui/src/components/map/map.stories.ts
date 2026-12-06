import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './map.js';
import './map-marker.js';
import '../avatar/avatar.js';
import '../card/card.js';
import '../popover/popover.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-map');

const meta = {
  title: 'Components/Map',
  component: 'grantcodes-map',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

/**
 * Default map showing a location in Granollers, Catalonia.
 */
export const Default = {
  args: {
    lat: '41.648747',
    lng: '2.161975',
    zoom: 14,
    label: 'Granollers, Catalonia',
  },
};

/**
 * Map with a directions link below.
 */
export const WithDirections = {
  args: {
    lat: '41.648747',
    lng: '2.161975',
    zoom: 14,
    label: 'Granollers, Catalonia',
    'directions-url': 'https://maps.google.com/?q=41.648747,2.161975',
  },
};

/**
 * Map with a custom height.
 */
export const CustomHeight = {
  args: {
    lat: '48.8566',
    lng: '2.3522',
    zoom: 12,
    label: 'Paris, France',
    height: '600px',
  },
};

/**
 * Inside a card the map runs edge to edge and drops its own border and radius.
 */
export const InCard = {
  render: () => html`
    <grantcodes-card style="max-inline-size: 480px;">
      <p>Checked in at Granollers.</p>
      <grantcodes-map lat="41.6083" lng="2.2875" zoom="15" label="Map of Granollers" height="14rem"></grantcodes-map>
    </grantcodes-card>
  `,
};

/**
 * `cooperative-gestures` lets the page scroll over the map: Ctrl/⌘ + scroll zooms, and touch needs two fingers.
 */
export const CooperativeGestures = {
  render: () => html`
    <p style="max-inline-size: 40rem;">Scroll the page over the map; hold Ctrl or ⌘ to zoom it.</p>
    <grantcodes-map lat="41.648747" lng="2.161975" label="Granollers, Catalonia" cooperative-gestures></grantcodes-map>
    <div style="block-size: 100vh;"></div>
  `,
};

const checkins = [
  { name: 'Ada Lovelace', place: 'Granollers', lat: '41.6083', lng: '2.2875' },
  { name: 'Grace Hopper', place: 'Barcelona', lat: '41.3874', lng: '2.1686' },
  { name: 'Alan Turing', place: 'Girona', lat: '41.9794', lng: '2.8214' },
  { name: 'Katherine Johnson', place: 'Vic', lat: '41.9301', lng: '2.2549' },
  { name: 'Margaret Hamilton', place: 'Sitges', lat: '41.2371', lng: '1.8059' },
  { name: 'Tim Berners-Lee', place: 'Tarragona', lat: '41.1189', lng: '1.2445' },
];

/**
 * Without `lat`/`lng` the map fits its `grantcodes-map-marker` children. Each marker holds any content; here an avatar
 * button opens a popover.
 */
export const Markers = {
  render: () => html`
    <grantcodes-map label="Recent check-ins" height="28rem">
      ${checkins.map(
        (checkin) => html`
          <grantcodes-map-marker lat=${checkin.lat} lng=${checkin.lng}>
            <grantcodes-popover>
              <button
                slot="trigger"
                type="button"
                aria-label=${checkin.name}
                style="padding: 0; border: 2px solid white; border-radius: 50%; background: none; cursor: pointer; box-shadow: var(--g-box-shadow-sm);"
              >
                <grantcodes-avatar name=${checkin.name} size="sm"></grantcodes-avatar>
              </button>
              <p style="margin: 0;"><strong>${checkin.name}</strong> checked in at ${checkin.place}.</p>
            </grantcodes-popover>
          </grantcodes-map-marker>
        `,
      )}
    </grantcodes-map>
  `,
};

/**
 * In the dark colour scheme `--g-map-filter` dims the tiles only; markers keep their colours.
 */
export const Dark = {
  render: () => html`
    <div class="dark" style="padding: 1rem; background: var(--g-color-background-subtle);">
      <grantcodes-map label="Granollers, Catalonia" lat="41.648747" lng="2.161975">
        <grantcodes-map-marker lat="41.648747" lng="2.161975">
          <grantcodes-avatar name="Ada Lovelace" size="sm"></grantcodes-avatar>
        </grantcodes-map-marker>
      </grantcodes-map>
    </div>
  `,
};
