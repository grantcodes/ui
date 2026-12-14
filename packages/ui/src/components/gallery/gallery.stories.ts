import { html } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesGallery } from './gallery.js';
import './gallery.js';

const meta = {
  title: 'Components/Gallery',
  component: 'grantcodes-gallery',
};

export default meta;

const photos = Array.from({ length: 6 }, (_, index) => ({
  thumb: `https://picsum.photos/seed/${index + 1}/400/400`,
  full: `https://picsum.photos/seed/${index + 1}/1600/1200`,
  alt: `Photo ${index + 1}`,
}));

/** A grid of linked thumbnails; with a lightbox dialog a click shows the full image there. */
export const Gallery = {
  render: () => html`
    <grantcodes-gallery>
      ${photos.map(
        ({ thumb, full, alt }) => html`
          <figure>
            <a href=${full}><img src=${thumb} alt=${alt} width="400" height="400" /></a>
            <figcaption>${alt}</figcaption>
          </figure>
        `,
      )}
      <dialog slot="lightbox" closedby="any" aria-label="Full-size photo">
        <img alt="" />
        <figcaption></figcaption>
      </dialog>
    </grantcodes-gallery>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const gallery = canvasElement.querySelector<GrantCodesGallery>('grantcodes-gallery')!;
    await expect(gallery).not.toHaveAttribute('tabindex');
    await userEvent.click(gallery.querySelector('figure:nth-of-type(2) img')!);
    const lightbox = gallery.lightbox!;
    await waitFor(() => expect(lightbox.open).toBe(true));
    // A centred full-screen view blurs the page behind it.
    await expect(getComputedStyle(lightbox, '::backdrop').backdropFilter).toBe('blur(6px)');
    await expect(lightbox.querySelector('img')).toHaveAttribute('src', photos[1]!.full);
    await expect(lightbox.querySelector('img')).toHaveAttribute('alt', 'Photo 2');
    await expect(lightbox.querySelector('figcaption')).toHaveTextContent('Photo 2');
    lightbox.requestClose();
    await waitFor(() => expect(lightbox.open).toBe(false));
  },
};

const filmstrip = [400, 160, 360, 180, 160, 420, 160, 380, 200, 440];

/** One scrolling row at a fixed height; the row is a named, focusable region. */
export const Filmstrip = {
  render: () => html`
    <grantcodes-gallery variant="filmstrip">
      ${filmstrip.map(
        (width, index) =>
          html`<img src="https://picsum.photos/seed/${index + 10}/${width}/240" alt="Photo ${index + 1}" width=${width} height="240" />`,
      )}
    </grantcodes-gallery>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const gallery = canvasElement.querySelector<GrantCodesGallery>('grantcodes-gallery')!;
    await waitFor(() => expect(gallery).toHaveAttribute('tabindex', '0'));
    await expect(gallery._internals?.role).toBe('region');
    await expect(gallery._internals?.ariaLabel).toBe('Gallery');
    await expect(gallery.scrollWidth).toBeGreaterThan(gallery.clientWidth);
  },
};
