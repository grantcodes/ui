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
