import { html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect } from 'storybook/test';
import { X } from '../../icons.js';
import './list.js';
import '../avatar/avatar.js';
import '../badge/badge.js';
import '../button/button.js';

const meta = {
  title: 'Components/List',
  component: 'grantcodes-list',
};

export default meta;

/** Content rows in a `<ul>`, with leading controls, secondary metadata and trailing actions. */
export const Default = {
  render: () => html`
    <grantcodes-list>
      <ul>
        <li>
          <grantcodes-list-item>
            <input slot="start" type="checkbox" aria-label="Complete: Book Madrid trains" />
            Book Madrid trains
            <span slot="description">Personal</span>
            <grantcodes-badge slot="description" variant="danger">Overdue · 2026-11-20</grantcodes-badge>
          </grantcodes-list-item>
        </li>
        <li>
          <grantcodes-list-item>
            <input slot="start" type="checkbox" aria-label="Complete: Launch new version of Together" />
            Launch new version of Together
            <span slot="description">project:together</span>
            <grantcodes-badge slot="description" variant="warning">Due today</grantcodes-badge>
          </grantcodes-list-item>
        </li>
        <li>
          <grantcodes-list-item>
            Check stylelint plugin updates
            <span slot="description">Personal</span>
            <grantcodes-button slot="end" size="sm" variant="outline"><button type="button">+ Today</button></grantcodes-button>
          </grantcodes-list-item>
        </li>
      </ul>
    </grantcodes-list>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const list = canvasElement.querySelector('ul')!;
    await expect(getComputedStyle(list).listStyleType).toBe('none');
    await expect(getComputedStyle(list).paddingInlineStart).toBe('0px');
  },
};

/** An `<ol>` when the order means something, e.g. an itinerary. */
export const Ordered = {
  render: () => html`
    <grantcodes-list style="max-inline-size: 28rem">
      <ol>
        ${[
          ['09:00', 'Train to Madrid', 'Barcelona Sants'],
          ['12:30', 'Lunch', 'Mercado de San Miguel'],
          ['15:00', 'Prado museum', 'Paseo del Prado'],
        ].map(
          ([time, title, place]) => html`
            <li>
              <grantcodes-list-item>
                <time slot="start" datetime=${time} style="font-variant-numeric: tabular-nums">${time}</time>
                ${title}
                <span slot="description">${place}</span>
              </grantcodes-list-item>
            </li>
          `,
        )}
      </ol>
    </grantcodes-list>
  `,
};

/** A link as the title makes the whole row clickable; the trailing button stays separately operable. */
export const Links = {
  render: () => html`
    <grantcodes-list>
      <ul>
        ${['dougbeal.com', 'tantek.com', 'aaronparecki.com'].map(
          (site) => html`
            <li>
              <grantcodes-list-item>
                <a href="https://${site}">${site}</a>
                <span slot="description">Feed · Updated 4 hours ago</span>
                <grantcodes-button slot="end" size="sm" variant="ghost"><button type="button"><grantcodes-icon role="img" aria-label="Unfollow ${site}">${unsafeSVG(X)}</grantcodes-icon></button></grantcodes-button>
              </grantcodes-list-item>
            </li>
          `,
        )}
      </ul>
    </grantcodes-list>
  `,
};

/** A plain list inside `<nav>`; `aria-current` on the link marks the active page. */
export const Navigation = {
  render: () => html`
    <nav aria-label="Channels" style="max-inline-size: 20rem">
      <grantcodes-list plain>
        <ul>
          <li><grantcodes-list-item><a href="#home">Home</a></grantcodes-list-item></li>
          <li>
            <grantcodes-list-item>
              <span slot="start" aria-hidden="true">🏠</span>
              <a href="#bcn" aria-current="page">BCN</a>
              <grantcodes-badge slot="end" variant="primary">1</grantcodes-badge>
            </grantcodes-list-item>
          </li>
          <li>
            <grantcodes-list-item>
              <span slot="start" aria-hidden="true">👨‍💻</span>
              <a href="#tech">Tech</a>
              <grantcodes-badge slot="end" variant="primary">35</grantcodes-badge>
            </grantcodes-list-item>
          </li>
          <li>
            <grantcodes-list-item>
              <span slot="start" aria-hidden="true">🖱️</span>
              <a href="#web">Web</a>
            </grantcodes-list-item>
          </li>
        </ul>
      </grantcodes-list>
    </nav>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const link = canvasElement.querySelector<HTMLAnchorElement>('a[aria-current="page"]')!;
    const row = link.closest('grantcodes-list-item')!;
    const other = canvasElement.querySelector('grantcodes-list-item')!;
    await expect(getComputedStyle(row).backgroundColor).not.toBe(getComputedStyle(other).backgroundColor);
    for (const item of canvasElement.querySelectorAll('li')) {
      await expect(getComputedStyle(item).borderBlockEndStyle).toBe('none');
    }

    // The stretched link covers the row, so a click anywhere on it follows the link.
    const box = row.getBoundingClientRect();
    await expect(document.elementFromPoint(box.left + box.width / 2, box.bottom - 2)).toBe(link);
  },
};

/** Avatars in the start region, e.g. a list of posts. The divider is on the square `<li>`, under the row's rounded hover and current fill. */
export const WithAvatars = {
  render: () => html`
    <grantcodes-list style="max-inline-size: 28rem">
      <ul>
        <li>
          <grantcodes-list-item>
            <grantcodes-avatar slot="start" initials="MP" size="small"></grantcodes-avatar>
            <a href="#post-1" aria-current="page">Així ha votat el Clot-Camp de l'Arpa el 29N: consulta el mapa interactiu</a>
            <time slot="description" datetime="2026-11-30T08:00">8 hours ago</time>
          </grantcodes-list-item>
        </li>
        <li>
          <grantcodes-list-item>
            <grantcodes-avatar slot="start" initials="HC" size="small"></grantcodes-avatar>
            <a href="#post-2">Xerrada: violència obstètrica des d'una perspectiva interseccional</a>
            <time slot="description" datetime="2026-11-29">yesterday</time>
          </grantcodes-list-item>
        </li>
        <li>
          <grantcodes-list-item>
            <grantcodes-avatar slot="start" initials="AP" size="small"></grantcodes-avatar>
            <a href="#post-3">Notes from IndieWebCamp Barcelona</a>
            <time slot="description" datetime="2026-11-28">2 days ago</time>
          </grantcodes-list-item>
        </li>
      </ul>
    </grantcodes-list>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const items = [...canvasElement.querySelectorAll('li')];
    const row = items[0].querySelector('grantcodes-list-item')!;
    await expect(getComputedStyle(items[0]).borderBlockEndStyle).toBe('solid');
    await expect(getComputedStyle(items[0]).borderStartStartRadius).toBe('0px');
    await expect(getComputedStyle(items.at(-1)!).borderBlockEndStyle).toBe('none');
    await expect(getComputedStyle(row).borderBlockEndStyle).toBe('none');
    await expect(getComputedStyle(row).borderStartStartRadius).not.toBe('0px');
  },
};
