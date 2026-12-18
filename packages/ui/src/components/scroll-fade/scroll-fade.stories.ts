import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import './scroll-fade.js';
import '../card/card.js';
import '../list/list.js';

const meta = {
  title: 'Components/Scroll Fade',
  component: 'grantcodes-scroll-fade',
};

export default meta;

type Story = { canvasElement: HTMLElement };

// `test:storybook` runs every story under reduced motion, and the `motion` tag again without it.
const fades = () =>
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline', 'scroll()');

const fadeLengths = (element: Element) => {
  const style = getComputedStyle(element);
  return [style.getPropertyValue('--_scroll-fade-start'), style.getPropertyValue('--_scroll-fade-end')];
};

const expectFades = (element: Element, start: string, end: string) =>
  waitFor(() => expect(fadeLengths(element)).toEqual([start, end]));

/** At the scroll start only the end edge fades; resolves to the fade length, which varies by theme. */
const expectStart = async (element: Element) => {
  await waitFor(() => {
    const [start, end] = fadeLengths(element);
    expect(start).toBe('0px');
    expect(Number.parseFloat(end!)).toBeGreaterThan(0);
  });
  return fadeLengths(element)[1]!;
};

const items = Array.from({ length: 12 }, (_, index) => `Item ${index + 1}`);

const cards = (count: number) =>
  Array.from(
    { length: count },
    (_, index) => html`
      <grantcodes-card style="flex: 0 0 12rem">
        <h3 slot="header">Card ${index + 1}</h3>
        <p>Scrolls sideways.</p>
      </grantcodes-card>
    `,
  );

/**
 * The host is the scroller: give it a block size. The bottom edge fades while more content is
 * below; the top fade grows in as you scroll away from the start, and the bottom fade shrinks
 * away as you reach the end.
 */
export const ScrollFade = {
  tags: ['motion'],
  render: () => html`
    <grantcodes-scroll-fade style="max-block-size: 16rem">
      <grantcodes-list>
        <ul>
          ${items.map((item) => html`<li><grantcodes-list-item>${item}</grantcodes-list-item></li>`)}
        </ul>
      </grantcodes-list>
    </grantcodes-scroll-fade>
  `,
  play: async ({ canvasElement }: Story) => {
    const scroller = canvasElement.querySelector('grantcodes-scroll-fade')!;
    await expect(scroller.scrollHeight).toBeGreaterThan(scroller.clientHeight);
    if (!fades()) {
      // Reduced motion: plain scrolling, no mask.
      await expect(getComputedStyle(scroller).maskImage).toBe('none');
      return;
    }
    const size = await expectStart(scroller);
    // The top fade grows with the first fade length of scrolling.
    scroller.scrollTop = Math.round(Number.parseFloat(size) / 2);
    await waitFor(() =>
      expect(Number.parseFloat(fadeLengths(scroller)[0]!)).toBeCloseTo(scroller.scrollTop, 0),
    );
    scroller.scrollTop = (scroller.scrollHeight - scroller.clientHeight) / 2;
    await expectFades(scroller, size, size);
    scroller.scrollTop = scroller.scrollHeight;
    await expectFades(scroller, size, '0px');
  },
};

/** `axis="x"` scrolls the inline axis. The row's layout is yours: here a flex row of cards. */
export const Horizontal = {
  tags: ['motion'],
  render: () => html`
    <grantcodes-scroll-fade axis="x" style="display: flex; gap: var(--g-spacing-md); max-inline-size: 32rem">
      ${cards(6)}
    </grantcodes-scroll-fade>
  `,
  play: async ({ canvasElement }: Story) => {
    const scroller = canvasElement.querySelector('grantcodes-scroll-fade')!;
    await expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth);
    await expect(scroller.scrollHeight).toBe(scroller.clientHeight);
    if (!fades()) return;
    const size = await expectStart(scroller);
    // The start fade grows with the first fade length of scrolling.
    scroller.scrollLeft = Math.round(Number.parseFloat(size) / 2);
    await waitFor(() =>
      expect(Number.parseFloat(fadeLengths(scroller)[0]!)).toBeCloseTo(scroller.scrollLeft, 0),
    );
    scroller.scrollLeft = scroller.scrollWidth;
    await expectFades(scroller, size, '0px');
  },
};

/** In right-to-left content the fades follow the scroll start and end, so the start is on the right. */
export const RightToLeft = {
  tags: ['motion'],
  render: () => html`
    <div dir="rtl">
      <grantcodes-scroll-fade axis="x" style="display: flex; gap: var(--g-spacing-md); max-inline-size: 32rem">
        ${cards(6)}
      </grantcodes-scroll-fade>
    </div>
  `,
  play: async ({ canvasElement }: Story) => {
    const scroller = canvasElement.querySelector('grantcodes-scroll-fade')!;
    if (!fades()) return;
    const size = await expectStart(scroller);
    // The fades run from the right, where scrolling starts.
    await expect(getComputedStyle(scroller).maskImage).toContain('linear-gradient(to left');
    scroller.scrollLeft = -scroller.scrollWidth;
    await expectFades(scroller, size, '0px');
  },
};

/** Content that fits does not scroll, so neither edge fades. */
export const ShortContent = {
  tags: ['motion'],
  render: () => html`
    <grantcodes-scroll-fade style="max-block-size: 16rem">
      <grantcodes-list>
        <ul>
          ${items.slice(0, 2).map((item) => html`<li><grantcodes-list-item>${item}</grantcodes-list-item></li>`)}
        </ul>
      </grantcodes-list>
    </grantcodes-scroll-fade>
  `,
  play: async ({ canvasElement }: Story) => {
    const scroller = canvasElement.querySelector('grantcodes-scroll-fade')!;
    await expect(scroller.scrollHeight).toBe(scroller.clientHeight);
    if (!fades()) return;
    await expectFades(scroller, '0px', '0px');
  },
};

/** `--g-scroll-fade-size` sets a longer or shorter fade than the default. */
export const CustomSize = {
  tags: ['motion'],
  render: () => html`
    <grantcodes-scroll-fade style="max-block-size: 16rem; --g-scroll-fade-size: 6rem">
      ${items.map((item) => html`<p>${item}</p>`)}
    </grantcodes-scroll-fade>
  `,
  play: async ({ canvasElement }: Story) => {
    if (!fades()) return;
    const scroller = canvasElement.querySelector('grantcodes-scroll-fade')!;
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    await expect(await expectStart(scroller)).toBe(`${6 * rem}px`);
  },
};
