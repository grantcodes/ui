import { html } from 'lit';
import { expect } from 'storybook/test';
import './media-text.js';
import '../button/button.js';

const meta = {
  title: 'Blocks/MediaText',
  component: 'grantcodes-media-text',
  parameters: { layout: 'fullscreen' },
};

export default meta;

const section = (attrs: { reverse?: boolean; variant?: string } = {}) => html`
  <grantcodes-media-text ?reverse=${attrs.reverse} variant=${attrs.variant ?? 'page'}>
    <img slot="media" src="https://picsum.photos/seed/grantcodes-media-text/960/720" alt="A workshop space with benches" width="960" height="720" />
    <h2>Room to build together</h2>
    <p>A shared workshop with tools, benches and people who know how to use them.</p>
    <grantcodes-button href="/visit" .text=${'Plan a visit'}></grantcodes-button>
  </grantcodes-media-text>
`;

/** Media beside the text on wide screens; the text stays centred however tall the media is. */
export const MediaText = {
  render: () => section(),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const media = canvasElement.querySelector('[slot="media"]')!.getBoundingClientRect();
    const heading = canvasElement.querySelector('h2')!.getBoundingClientRect();
    if (window.innerWidth >= 768) await expect(heading.left).toBeGreaterThan(media.right);
  },
};

/** `reverse` puts the media after the text. */
export const ReverseMedia = {
  render: () => section({ reverse: true }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const media = canvasElement.querySelector('[slot="media"]')!.getBoundingClientRect();
    const heading = canvasElement.querySelector('h2')!.getBoundingClientRect();
    if (window.innerWidth >= 768) await expect(media.left).toBeGreaterThan(heading.right);
  },
};

export const RaisedSurface = { render: () => section({ variant: 'raised' }) };

export const BrandSurface = { render: () => section({ variant: 'brand' }) };
