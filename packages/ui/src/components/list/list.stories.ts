import { html } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { expect } from 'storybook/test';
import { X } from '../../icons.js';
import './list.js';
import '../icon/icon.js';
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
        <grantcodes-button slot="end" size="sm" variant="outline">+ Today</grantcodes-button>
      </grantcodes-list-item>
    </grantcodes-list>
  `,
};

/** `href` makes the whole row a link; the trailing button stays separately operable. */
export const Links = {
  render: () => html`
    <grantcodes-list>
      ${['dougbeal.com', 'tantek.com', 'aaronparecki.com'].map(
        (site) => html`
          <grantcodes-list-item href="https://${site}">
            ${site}
            <span slot="description">Feed · Updated 4 hours ago</span>
            <grantcodes-button slot="end" size="sm" variant="ghost">
              <grantcodes-icon role="img" aria-label="Unfollow ${site}">${unsafeHTML(X)}</grantcodes-icon>
            </grantcodes-button>
          </grantcodes-list-item>
        `,
      )}
    </grantcodes-list>
  `,
};

/** A plain list inside `<nav>`; `current` marks the active page. */
export const Navigation = {
  render: () => html`
    <nav aria-label="Channels" style="max-inline-size: 20rem">
      <grantcodes-list plain>
        <grantcodes-list-item href="#home">Home</grantcodes-list-item>
        <grantcodes-list-item href="#bcn" current>
          <span slot="start" aria-hidden="true">🏠</span>
          BCN
          <grantcodes-badge slot="end" variant="primary">1</grantcodes-badge>
        </grantcodes-list-item>
        <grantcodes-list-item href="#tech">
          <span slot="start" aria-hidden="true">👨‍💻</span>
          Tech
          <grantcodes-badge slot="end" variant="primary">35</grantcodes-badge>
        </grantcodes-list-item>
        <grantcodes-list-item href="#web">
          <span slot="start" aria-hidden="true">🖱️</span>
          Web
        </grantcodes-list-item>
      </grantcodes-list>
    </nav>
  `,
  play: async ({ canvasElement }: any) => {
    const current = canvasElement.querySelector('grantcodes-list-item[current]');
    const link = current.shadowRoot.querySelector('a');

    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(link).toHaveAttribute('href', '#bcn');

    current.focus();
    await expect(current.shadowRoot.activeElement).toBe(link);
    link.blur();
  },
};

/** Avatars in the start slot, e.g. a list of posts. */
export const WithAvatars = {
  render: () => html`
    <grantcodes-list style="max-inline-size: 28rem">
      <grantcodes-list-item href="#post-1">
        <grantcodes-avatar slot="start" initials="MP" size="small"></grantcodes-avatar>
        Així ha votat el Clot-Camp de l'Arpa el 29N: consulta el mapa interactiu
        <time slot="description" datetime="2026-11-30T08:00">8 hours ago</time>
      </grantcodes-list-item>
      <grantcodes-list-item href="#post-2">
        <grantcodes-avatar slot="start" initials="HC" size="small"></grantcodes-avatar>
        Xerrada: violència obstètrica des d'una perspectiva interseccional
        <time slot="description" datetime="2026-11-29">yesterday</time>
      </grantcodes-list-item>
    </grantcodes-list>
  `,
};
