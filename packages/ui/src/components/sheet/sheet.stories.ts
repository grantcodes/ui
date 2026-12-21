import { html, nothing } from 'lit';
import { expect, userEvent, waitFor } from 'storybook/test';
import type { GrantCodesSheet } from './sheet.js';
import './sheet.js';
import '../button/button.js';
import '../scroll-fade/scroll-fade.js';

const meta = {
  title: 'Components/Sheet',
  component: 'grantcodes-sheet',
  parameters: { layout: 'fullscreen' },
};

export default meta;

type Story = { canvasElement: HTMLElement };

const places = (count: number) =>
  Array.from(
    { length: count },
    (_, index) => html`<li><a href="#place-${index + 1}">Place ${index + 1}</a></li>`,
  );

/** A stand-in map: the sheet's parent, positioned so the sheet sits along its bottom. */
const area = (sheet: unknown, extra = '') => html`
  <div
    class="area ${extra}"
    style="position: relative; block-size: 32rem; overflow: hidden; background:
      repeating-linear-gradient(0deg, transparent 0 39px, color-mix(in oklch, currentColor 12%, transparent) 39px 40px),
      repeating-linear-gradient(90deg, transparent 0 39px, color-mix(in oklch, currentColor 12%, transparent) 39px 40px),
      var(--g-color-background-subtle); color: var(--g-color-content-subtle)"
  >
    ${sheet}
  </div>
`;

const sheet = ({ snap = 'half', isStatic = false, count = 6, controls = false } = {}) => html`
  <grantcodes-sheet aria-label="Places" snap=${snap} ?static=${isStatic}>
    <button slot="handle" type="button"></button>
    <header slot="header">
      <h2 style="flex: 1">Places</h2>
      ${
        controls
          ? html`<grantcodes-button variant="outline" color="neutral" size="sm"><button type="button" class="filter">Filter</button></grantcodes-button>
            <a href="#all">See all</a>`
          : nothing
      }
    </header>
    <grantcodes-scroll-fade>
      <ul style="margin: 0; padding: var(--g-spacing-sm) var(--g-spacing-md); display: grid; gap: var(--g-spacing-sm); list-style: none">
        ${places(count)}
      </ul>
    </grantcodes-scroll-fade>
    <footer slot="footer"><grantcodes-button><button type="button">Add a place</button></grantcodes-button></footer>
  </grantcodes-sheet>
`;

const parts = (canvas: HTMLElement) => {
  const el = canvas.querySelector<GrantCodesSheet>('grantcodes-sheet')!;
  return {
    sheet: el,
    area: canvas.querySelector<HTMLElement>('.area')!,
    handle: el.querySelector<HTMLButtonElement>('[slot="handle"]')!,
    header: el.querySelector<HTMLElement>('[slot="header"]')!,
    content: el.querySelector<HTMLElement>('grantcodes-scroll-fade')!,
    footer: el.querySelector<HTMLElement>('[slot="footer"]')!,
  };
};

const height = (element: Element) => element.getBoundingClientRect().height;

/** The gap `full` leaves above the sheet: `--g-spacing-lg`, which varies by theme. */
const fullGap = () => {
  const probe = document.createElement('div');
  probe.style.inlineSize = 'var(--g-spacing-lg)';
  document.body.append(probe);
  const gap = probe.getBoundingClientRect().width;
  probe.remove();
  return gap;
};

const settled = (sheet: GrantCodesSheet) =>
  waitFor(() => expect(sheet.getAnimations()).toHaveLength(0));

const snaps = (sheet: HTMLElement) => {
  const seen: string[] = [];
  sheet.addEventListener('snap-change', (event) => seen.push((event as CustomEvent).detail.snap));
  return seen;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const pointer = (target: Element, type: string, clientY: number) =>
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      composed: true,
      pointerId: 1,
      pointerType: 'touch',
      isPrimary: true,
      button: type === 'pointermove' ? -1 : 0,
      clientX: target.getBoundingClientRect().left + 8,
      clientY,
    }),
  );

/** Drags `target` by `dy` (negative is up) in `steps` moves `stepMs` apart, then holds for `holdMs`. */
async function drag(target: Element, dy: number, { steps = 5, stepMs = 10, holdMs = 0 } = {}) {
  const start = target.getBoundingClientRect().top + 4;
  pointer(target, 'pointerdown', start);
  for (let step = 1; step <= steps; step++) {
    await sleep(stepMs);
    pointer(target, 'pointermove', start + (dy * step) / steps);
  }
  if (holdMs) await sleep(holdMs);
  pointer(target, 'pointerup', start + dy);
}

/** Reads a computed colour as sRGB through a canvas, so `oklch()` values work too. */
const luminance = (color: string) => {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The handle bar keeps 3:1 against the sheet (WCAG 1.4.11). */
const expectBarContrast = async (sheet: HTMLElement, handle: HTMLElement) => {
  const bar = getComputedStyle(handle, '::before').backgroundColor;
  await expect(contrast(bar, getComputedStyle(sheet).backgroundColor)).toBeGreaterThanOrEqual(3);
};

/**
 * Over a map at `half`. A tap, Enter or Space on the handle cycles peek → half → full, the arrow
 * keys step, and once it settles the sheet reports the area it covers.
 */
export const SheetOverMap = {
  render: () => area(sheet()),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, area: parent, handle } = parts(canvasElement);
    const seen = snaps(el);
    await settled(el);
    await expect(handle).toHaveAccessibleName('Sheet size: half. Change size');
    await expect(height(el)).toBeCloseTo(height(parent) / 2, 0);
    await expectBarContrast(el, handle);

    const reported = () =>
      Number.parseFloat(parent.style.getPropertyValue('--g-sheet-inset-block-end'));
    await waitFor(() => expect(reported()).toBeCloseTo(height(el), 0));
    await expect(el.insets.bottom).toBe(Math.round(height(el)));

    await userEvent.click(handle);
    await waitFor(() => expect(el.snap).toBe('full'));
    await settled(el);
    await expect(height(el)).toBeCloseTo(height(parent) - fullGap(), 0);
    await waitFor(() => expect(reported()).toBeCloseTo(height(el), 0));
    await expect(handle).toHaveAccessibleName('Sheet size: full. Change size');

    // Keyboard: the handle is the first stop, its ring visible and inside the sheet.
    handle.blur();
    await userEvent.tab();
    await expect(handle).toHaveFocus();
    await expect(handle.matches(':focus-visible')).toBe(true);
    await expect(Number.parseFloat(getComputedStyle(handle).outlineWidth)).toBeGreaterThan(0);
    await expect(Number.parseFloat(getComputedStyle(handle).outlineOffset)).toBeLessThan(0);
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{ArrowDown}');
    await expect(el.snap).toBe('peek');
    await userEvent.keyboard('{Enter}');
    await expect(el.snap).toBe('half');
    await userEvent.keyboard(' ');
    await expect(el.snap).toBe('full');
    await userEvent.keyboard('{ArrowUp}');
    await expect(el.snap).toBe('full');
    await expect(seen).toEqual(['full', 'half', 'peek', 'half', 'full']);
  },
};

/** `peek` shows the handle and header alone; the content and footer are hidden. */
export const SheetPeek = {
  render: () => area(sheet({ snap: 'peek' })),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, handle, header, content, footer } = parts(canvasElement);
    await settled(el);
    await expect(height(el)).toBeCloseTo(height(handle) + height(header) + 1, 0);
    await expect(getComputedStyle(content).visibility).toBe('hidden');
    await expect(footer).not.toBeVisible();
  },
};

/** `full` leaves a strip of the map showing above it. */
export const SheetFull = {
  render: () => area(sheet({ snap: 'full' })),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, area: parent } = parts(canvasElement);
    await settled(el);
    await expect(el.getBoundingClientRect().top - parent.getBoundingClientRect().top).toBeCloseTo(
      fullGap(),
      0,
    );
  },
};

/**
 * Dragging follows the finger and, on release, snaps to the stop nearest where the release
 * speed would carry it. A finger held still before letting go does not flick, and a drag never
 * clicks the handle.
 */
export const SheetDrag = {
  render: () => area(sheet()),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, area: parent, handle } = parts(canvasElement);
    const seen = snaps(el);
    await settled(el);
    const half = height(el);

    // Follows 1:1, with no transition.
    const top = handle.getBoundingClientRect().top + 4;
    pointer(handle, 'pointerdown', top);
    pointer(handle, 'pointermove', top - 3);
    await expect(height(el)).toBe(half);
    pointer(handle, 'pointermove', top - 50);
    await expect(el.matches(':state(dragging)')).toBe(true);
    await expect(getComputedStyle(el).transitionDuration).toBe('0s');
    await expect(height(el)).toBeCloseTo(half + 50, 0);
    pointer(handle, 'pointermove', top - 80);
    await expect(height(el)).toBeCloseTo(half + 80, 0);
    await sleep(150);
    pointer(handle, 'pointerup', top - 80);
    // A drag is not a tap: the click that follows does not cycle.
    handle.click();
    await expect(el.snap).toBe('half');
    await expect(el.matches(':state(dragging)')).toBe(false);
    await settled(el);
    await expect(height(el)).toBeCloseTo(half, 0);

    // A short quick flick up reaches full.
    await drag(handle, -60, { steps: 3, stepMs: 8 });
    await expect(el.snap).toBe('full');
    await settled(el);
    await expect(height(el)).toBeCloseTo(height(parent) - fullGap(), 0);

    // The same move, held still before release, stays at the nearest stop.
    await drag(handle, 60, { steps: 3, stepMs: 8, holdMs: 150 });
    await expect(el.snap).toBe('full');
    await settled(el);

    // A slow drag down past the middle settles at the nearest stop.
    await drag(handle, height(parent) / 2 - 20, { steps: 10, stepMs: 30, holdMs: 120 });
    await expect(el.snap).toBe('half');
    await expect(seen).toEqual(['full', 'half']);
  },
};

/**
 * Empty header space drags the sheet; the header's button and link keep working and never start
 * a drag.
 */
export const SheetHeaderControls = {
  render: () => area(sheet({ controls: true })),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, header } = parts(canvasElement);
    const filter = header.querySelector<HTMLButtonElement>('.filter')!;
    let filtered = 0;
    filter.addEventListener('click', () => filtered++);
    await settled(el);

    await drag(filter, -120, { steps: 4, stepMs: 8 });
    await expect(el.matches(':state(dragging)')).toBe(false);
    await expect(el.snap).toBe('half');
    await userEvent.click(filter);
    await expect(filtered).toBe(1);

    await drag(header.querySelector('h2')!, -120, { steps: 4, stepMs: 8 });
    await expect(el.snap).toBe('full');
  },
};

/** Only the content scrolls, and it keeps its scroll to itself; the header and footer stay put. */
export const SheetLongList = {
  render: () => area(sheet({ count: 40 })),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, header, content, footer } = parts(canvasElement);
    await settled(el);
    await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
    await expect(getComputedStyle(content).overscrollBehaviorY).toBe('contain');
    const headerTop = header.getBoundingClientRect().top;
    content.scrollTop = content.scrollHeight;
    await expect(header.getBoundingClientRect().top).toBe(headerTop);
    await expect(footer).toBeVisible();
    await expect(footer.getBoundingClientRect().bottom).toBeCloseTo(
      el.getBoundingClientRect().bottom,
      0,
    );
  },
};

/**
 * `static` drops the stops, handle and drag, leaving a panel to restyle; here a floating card at
 * the start of the map, which then reports the side it covers.
 */
export const SheetStatic = {
  render: () =>
    area(html`
      <grantcodes-sheet
        aria-label="Places"
        static
        style="position: absolute; inset-block: var(--g-spacing-sm); inset-inline-start: var(--g-spacing-sm); inline-size: 20rem"
      >
        <button slot="handle" type="button"></button>
        <header slot="header"><h2>Places</h2></header>
        <grantcodes-scroll-fade>
          <ul style="margin: 0; padding: var(--g-spacing-sm) var(--g-spacing-md); display: grid; gap: var(--g-spacing-sm); list-style: none">
            ${places(30)}
          </ul>
        </grantcodes-scroll-fade>
        <footer slot="footer"><grantcodes-button><button type="button">Add a place</button></grantcodes-button></footer>
      </grantcodes-sheet>
    `),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, area: parent, handle, header, content } = parts(canvasElement);
    const seen = snaps(el);
    await expect(handle).not.toBeVisible();
    await expect(getComputedStyle(el).borderEndEndRadius).not.toBe('0px');
    await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
    await drag(header, -100, { steps: 4, stepMs: 8 });
    await expect(seen).toEqual([]);
    await waitFor(() =>
      expect(el.insets.left).toBe(
        Math.round(el.getBoundingClientRect().right - parent.getBoundingClientRect().left),
      ),
    );
    await expect(el.insets.bottom).toBe(0);
  },
};

/** In the dark colour scheme the handle bar still keeps 3:1 against the sheet. */
export const SheetDark = {
  render: () => area(sheet(), 'dark'),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, handle } = parts(canvasElement);
    await expect(getComputedStyle(el).colorScheme).toBe('dark');
    await expectBarContrast(el, handle);
  },
};

/**
 * With motion, the snap animates and the covered area is reported once, after it settles, not
 * every frame.
 */
export const SheetSettles = {
  tags: ['motion'],
  render: () => area(sheet()),
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, handle } = parts(canvasElement);
    await settled(el);
    // Each report with the sheet's running animations at that moment.
    const reports: [number, number][] = [];
    el.addEventListener('inset-change', (event) => {
      reports.push([(event as CustomEvent).detail.bottom, el.getAnimations().length]);
    });
    handle.click();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await expect(el.getAnimations().length).toBeGreaterThan(0);
    }
    await settled(el);
    await waitFor(() => expect(reports).toHaveLength(1));
    await sleep(100);
    await expect(reports).toEqual([[Math.round(height(el)), 0]]);
  },
};

/**
 * On a `viewport-fit=cover` page the sheet pads its regions clear of the home indicator and, in
 * landscape, the notch, while its background still reaches the edges. A keyboard lift counts
 * towards the bottom inset. Desktop browsers report no insets, so the story sets
 * `--g-safe-area-inset-*` to a notched phone's in landscape (the shaded bands).
 */
export const SheetSafeArea = {
  render: () => html`
    <div style="position: relative; --g-safe-area-inset-bottom: 21px; --g-safe-area-inset-left: 47px; --g-safe-area-inset-right: 47px">
      ${area(sheet())}
      <div
        aria-hidden="true"
        style="position: absolute; inset: 0; pointer-events: none; border-style: solid; border-color: rgb(0 0 0 / 0.25);
          border-width: 0 var(--g-safe-area-inset-right) var(--g-safe-area-inset-bottom) var(--g-safe-area-inset-left)"
      ></div>
    </div>
  `,
  play: async ({ canvasElement }: Story) => {
    const { sheet: el, area: parent, header, footer } = parts(canvasElement);
    await settled(el);
    const box = el.getBoundingClientRect();
    await expect(box.bottom).toBeCloseTo(parent.getBoundingClientRect().bottom, 0);
    await expect(box.width).toBeCloseTo(parent.getBoundingClientRect().width, 0);
    await expect(footer.getBoundingClientRect().bottom).toBeCloseTo(box.bottom - 21, 0);
    // Inside the sheet's side borders.
    await expect(header.getBoundingClientRect().left).toBeCloseTo(box.left + el.clientLeft + 47, 0);
    await expect(header.getBoundingClientRect().right).toBeCloseTo(box.right - el.clientLeft - 47, 0);

    // Lifted above a keyboard, the inset is not added on top of the lift.
    const padding = () => Number.parseFloat(getComputedStyle(el).paddingBottom);
    el.style.setProperty('--_sheet-keyboard', '15px');
    await expect(padding()).toBeCloseTo(6, 0);
    el.style.setProperty('--_sheet-keyboard', '300px');
    await expect(padding()).toBe(0);
    el.style.removeProperty('--_sheet-keyboard');
    await expect(padding()).toBeCloseTo(21, 0);
  },
};
