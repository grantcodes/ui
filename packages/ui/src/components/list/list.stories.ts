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

/** Content rows with leading controls, secondary metadata and trailing actions. */
export const Default = {
  render: () => html`
    <grantcodes-list>
      <grantcodes-list-item>
        <input slot="start" type="checkbox" aria-label="Complete: Book Madrid trains" />
        Book Madrid trains
        <span slot="description">Personal</span>
        <grantcodes-badge slot="description" variant="danger">Overdue · 2026-11-20</grantcodes-badge>
      </grantcodes-list-item>
      <grantcodes-list-item>
        <input slot="start" type="checkbox" aria-label="Complete: Launch new version of Together" />
        Launch new version of Together
        <span slot="description">project:together</span>
        <grantcodes-badge slot="description" variant="warning">Due today</grantcodes-badge>
      </grantcodes-list-item>
      <grantcodes-list-item>
        Check stylelint plugin updates
        <span slot="description">Personal</span>
        <grantcodes-button slot="end" size="sm" variant="outline"><button type="button">+ Today</button></grantcodes-button>
      </grantcodes-list-item>
    </grantcodes-list>
  `,
};

/** A link as the title makes the whole row clickable; the trailing button stays separately operable. */
export const Links = {
  render: () => html`
    <grantcodes-list>
      ${['dougbeal.com', 'tantek.com', 'aaronparecki.com'].map(
        (site) => html`
          <grantcodes-list-item>
            <a href="https://${site}">${site}</a>
            <span slot="description">Feed · Updated 4 hours ago</span>
            <grantcodes-button slot="end" size="sm" variant="ghost"><button type="button"><grantcodes-icon role="img" aria-label="Unfollow ${site}">${unsafeSVG(X)}</grantcodes-icon></button></grantcodes-button>
          </grantcodes-list-item>
        `,
      )}
    </grantcodes-list>
  `,
};

/** A plain list inside `<nav>`; `aria-current` on the link marks the active page. */
export const Navigation = {
  render: () => html`
    <nav aria-label="Channels" style="max-inline-size: 20rem">
      <grantcodes-list plain>
        <grantcodes-list-item><a href="#home">Home</a></grantcodes-list-item>
        <grantcodes-list-item>
          <span slot="start" aria-hidden="true">🏠</span>
          <a href="#bcn" aria-current="page">BCN</a>
          <grantcodes-badge slot="end" variant="primary">1</grantcodes-badge>
        </grantcodes-list-item>
        <grantcodes-list-item>
          <span slot="start" aria-hidden="true">👨‍💻</span>
          <a href="#tech">Tech</a>
          <grantcodes-badge slot="end" variant="primary">35</grantcodes-badge>
        </grantcodes-list-item>
        <grantcodes-list-item>
          <span slot="start" aria-hidden="true">🖱️</span>
          <a href="#web">Web</a>
        </grantcodes-list-item>
      </grantcodes-list>
    </nav>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const link = canvasElement.querySelector<HTMLAnchorElement>('a[aria-current="page"]')!;
    const row = link.closest('grantcodes-list-item')!;
    const other = canvasElement.querySelector('grantcodes-list-item')!;
    await expect(getComputedStyle(row).backgroundColor).not.toBe(getComputedStyle(other).backgroundColor);

    // The stretched link covers the row, so a click anywhere on it follows the link.
    const box = row.getBoundingClientRect();
    await expect(document.elementFromPoint(box.left + box.width / 2, box.bottom - 2)).toBe(link);
  },
};

/** Avatars in the start slot, e.g. a list of posts. */
export const WithAvatars = {
  render: () => html`
    <grantcodes-list style="max-inline-size: 28rem">
      <grantcodes-list-item>
        <grantcodes-avatar slot="start" initials="MP" size="small"></grantcodes-avatar>
        <a href="#post-1">Així ha votat el Clot-Camp de l'Arpa el 29N: consulta el mapa interactiu</a>
        <time slot="description" datetime="2026-11-30T08:00">8 hours ago</time>
      </grantcodes-list-item>
      <grantcodes-list-item>
        <grantcodes-avatar slot="start" initials="HC" size="small"></grantcodes-avatar>
        <a href="#post-2">Xerrada: violència obstètrica des d'una perspectiva interseccional</a>
        <time slot="description" datetime="2026-11-29">yesterday</time>
      </grantcodes-list-item>
    </grantcodes-list>
  `,
};
