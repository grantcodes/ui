import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { Accessibility, BookOpen, Blocks, Package, Palette, Zap } from '../../icons.js';
import '../icon/icon.js';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesFeatureList } from './feature-list.component.js';
import './feature-list.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-feature-list');

type StoryArgs = Partial<GrantCodesFeatureList>;

const ICONS: Record<string, string> = { zap: Zap, accessibility: Accessibility, palette: Palette, blocks: Blocks, package: Package, 'book-open': BookOpen };
const FEATURES = [["zap","Fast by default","Small, standards-based components with no framework runtime."],["accessibility","Accessible","Native controls and landmarks, tested with the keyboard."],["palette","Themeable","Design tokens drive every colour, space and type size."],["blocks","Framework-agnostic","Plain HTML tags that work in React, Astro or none."],["package","Tree-shakeable","Import only the components you use."],["book-open","Well documented","Every component has stories and usage notes."]];

const meta = {
  title: 'Blocks/FeatureList',
  component: 'grantcodes-feature-list',
  args,
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-feature-list columns=${props.columns ?? nothing} align=${props.align ?? nothing} variant=${props.variant ?? nothing}>
      <h2>Everything you need</h2>
      <p>Built for developers who care about quality.</p>
      <ul>
      ${FEATURES.map(
        ([icon, title, description]) => html`<li>
          <grantcodes-icon aria-hidden="true">${unsafeSVG(ICONS[icon])}</grantcodes-icon>
          <h3>${title}</h3>
          <p>${description}</p>
        </li>`,
      )}
      </ul>
    </grantcodes-feature-list>
  `,
  parameters: { actions: { handles: events }, layout: 'fullscreen' },
};

export default meta;

export const Default = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('grantcodes-feature-list li')).toHaveLength(6));
  },
};

export const TwoColumn = { args: { columns: 2 } };

/** A link in an item's heading makes the whole item clickable. */
export const WithLinks = {
  render: () => html`
    <grantcodes-feature-list>
      <h2>Explore components</h2>
      <ul>
        <li><h3><a href="#button">Button</a></h3><p>Styles a native button or link.</p></li>
        <li><h3><a href="#card">Card</a></h3><p>Groups related content.</p></li>
        <li><h3><a href="#dialog">Dialog</a></h3><p>A native modal dialog.</p></li>
      </ul>
    </grantcodes-feature-list>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const item = canvasElement.querySelector('li')!.getBoundingClientRect();
    const link = getComputedStyle(canvasElement.querySelector('a')!, '::after');
    await expect(link.position).toBe('absolute');
    await expect(item.height).toBeGreaterThan(0);
  },
};
