import { html } from 'lit';
import { expect } from 'storybook/test';
import './dropzone.js';

const meta = {
  title: 'Components/Dropzone',
  component: 'grantcodes-dropzone',
};

export default meta;

/** The input covers the zone, so a click or a drop anywhere reaches it. */
export const Dropzone = {
  render: () => html`
    <grantcodes-dropzone>
      <input type="file" name="attachment" aria-label="Attachment" multiple />
      <p>Drop files here or click to choose</p>
    </grantcodes-dropzone>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // The input fills the zone inside its dashed border.
    const zone = canvasElement.querySelector('grantcodes-dropzone')!;
    const input = canvasElement.querySelector('input')!.getBoundingClientRect();
    await expect(input.width).toBeCloseTo(zone.clientWidth, 0);
    await expect(input.height).toBeCloseTo(zone.clientHeight, 0);
  },
};

/** With `fullscreen`, dragging files over the page grows it to fill the viewport. */
export const FullscreenOnDrag = {
  render: () => html`
    <grantcodes-dropzone fullscreen>
      <input type="file" name="attachment" aria-label="Attachment" />
      <p>Drag a file anywhere over the page</p>
    </grantcodes-dropzone>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector('grantcodes-dropzone')!;
    document.dispatchEvent(new Event('dragenter'));
    await expect(getComputedStyle(host).position).toBe('fixed');
    await expect(host.getBoundingClientRect().top).toBe(0);
    await expect(host.getBoundingClientRect().left).toBe(0);
    document.dispatchEvent(new Event('drop'));
    await expect(getComputedStyle(host).position).toBe('relative');
  },
};
