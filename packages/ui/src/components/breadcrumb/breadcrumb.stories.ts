import { html } from 'lit';
import { expect } from 'storybook/test';
import type { GrantCodesBreadcrumb } from './breadcrumb.component.js';
import './breadcrumb.js';

const meta = {
  title: 'Components/Breadcrumb',
  component: 'grantcodes-breadcrumb',
};

export default meta;

export const Breadcrumb = {
  render: () => html`
    <grantcodes-breadcrumb>
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/products/electronics">Electronics</a></li>
        <li><a href="/products/electronics/laptops" aria-current="page">Laptops</a></li>
      </ol>
    </grantcodes-breadcrumb>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // testing-library only reads role attributes; the landmark comes from ElementInternals.
    const nav = canvasElement.querySelector<GrantCodesBreadcrumb>('grantcodes-breadcrumb')!;
    await expect(nav._internals?.role).toBe('navigation');
    await expect(nav._internals?.ariaLabel).toBe('Breadcrumb');
    const [home, current] = [nav.querySelector('li')!, nav.querySelector('li:last-child')!];
    await expect(getComputedStyle(home, '::after').content).toBe('"/"');
    await expect(getComputedStyle(current, '::after').content).toBe('none');
  },
};

/** A trail too long for its container stays one line and scrolls, starting with the current item in view. */
export const LongTrail = {
  render: () => html`
    <div style="inline-size: 320px">
      <grantcodes-breadcrumb>
        <ol>
          <li><a href="/">Home</a></li>
          <li><a href="/projects">Projects</a></li>
          <li><a href="/projects/platform">Platform</a></li>
          <li><a href="/projects/platform/planning" aria-current="page">Quarterly planning notes</a></li>
        </ol>
      </grantcodes-breadcrumb>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const list = canvasElement.querySelector('ol')!;
    const items = [...list.querySelectorAll('li')].map((item) => item.getBoundingClientRect());
    const current = items.at(-1)!;
    const box = list.getBoundingClientRect();

    for (const item of items) await expect(item.height).toBe(items[0].height);
    for (const item of items) await expect(item.top).toBe(items[0].top);
    await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    await expect(current.left).toBeGreaterThanOrEqual(box.left);
    await expect(current.right).toBeLessThanOrEqual(box.right);
  },
};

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

export const DarkScheme = {
  render: () => html`
    <div class="dark" style="background: var(--g-color-background-default); padding: var(--g-spacing-md)">
      <grantcodes-breadcrumb>
        <ol>
          <li><a href="/">Home</a></li>
          <li><a href="/settings" aria-current="page">Settings</a></li>
        </ol>
      </grantcodes-breadcrumb>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const background = getComputedStyle(canvasElement.querySelector('.dark')!).backgroundColor;
    const link = getComputedStyle(canvasElement.querySelector('a')!).color;
    await expect(contrast(link, background)).toBeGreaterThanOrEqual(4.5);
  },
};

/** The separator is a CSS string in `--g-breadcrumb-separator`. */
export const CustomSeparator = {
  render: () => html`
    <grantcodes-breadcrumb style="--g-breadcrumb-separator: '›'">
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/blog" aria-current="page">Blog</a></li>
      </ol>
    </grantcodes-breadcrumb>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(getComputedStyle(canvasElement.querySelector('li')!, '::after').content).toBe('"›"');
  },
};
