import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, within } from 'storybook/test';
import { Bookmark, Heart, Share2 } from '../../icons.js';
import type { GrantCodesButtonGroup } from './button-group.component.js';
import './button-group.js';
import '../button/button.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-button-group');

const controls = (group: Element) =>
  [...group.querySelectorAll<HTMLElement>('grantcodes-button > button')].map((button) =>
    getComputedStyle(button),
  );

const meta = {
  title: 'Components/ButtonGroup',
  component: 'grantcodes-button-group',
  args,
  argTypes,
  render: ({ variant, orientation }: Partial<GrantCodesButtonGroup>) => html`
    <grantcodes-button-group aria-label="Actions" variant=${variant ?? nothing} orientation=${orientation ?? nothing}>
      <grantcodes-button><button type="button">Button 1</button></grantcodes-button>
      <grantcodes-button><button type="button">Button 2</button></grantcodes-button>
      <grantcodes-button><button type="button">Button 3</button></grantcodes-button>
    </grantcodes-button-group>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

/** Joined: only the outer corners are rounded. */
export const ButtonGroup = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const group = canvasElement.querySelector<GrantCodesButtonGroup>('grantcodes-button-group')!;
    // testing-library only reads role attributes; the group role comes from ElementInternals.
    await expect(group._internals?.role).toBe('group');
    const [first, middle, last] = controls(group);
    await expect(first.borderStartStartRadius).not.toBe('0px');
    await expect(first.borderStartEndRadius).toBe('0px');
    await expect(middle.borderStartStartRadius).toBe('0px');
    await expect(last.borderStartEndRadius).not.toBe('0px');
    await expect(group).not.toHaveAttribute('role');
  },
};

export const GhostIcons = {
  render: () => html`
    <grantcodes-button-group aria-label="Post actions" variant="spaced">
      <grantcodes-button variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label="Like post">${unsafeSVG(Heart)}</grantcodes-icon></button></grantcodes-button>
      <grantcodes-button variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label="Bookmark post">${unsafeSVG(Bookmark)}</grantcodes-icon></button></grantcodes-button>
      <grantcodes-button variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label="Share post">${unsafeSVG(Share2)}</grantcodes-icon></button></grantcodes-button>
    </grantcodes-button-group>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const group = canvasElement.querySelector<GrantCodesButtonGroup>('grantcodes-button-group')!;
    const names = ['Like post', 'Bookmark post', 'Share post'];
    const buttons = within(group).getAllByRole('button');
    for (const [index, button] of buttons.entries()) {
      await expect(button).toHaveAccessibleName(names[index]);
      await expect(button.offsetWidth).toBe(button.offsetHeight);
    }
    for (const style of controls(group)) {
      await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
      await expect(style.borderStartStartRadius).not.toBe('0px');
    }
  },
};

export const Vertical = {
  args: { orientation: 'vertical' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const group = canvasElement.querySelector<GrantCodesButtonGroup>('grantcodes-button-group')!;
    const [first, , last] = controls(group);
    await expect(first.borderStartEndRadius).not.toBe('0px');
    await expect(first.borderEndStartRadius).toBe('0px');
    await expect(last.borderStartEndRadius).toBe('0px');
    await expect(last.borderEndStartRadius).not.toBe('0px');
    const buttons = group.querySelectorAll('grantcodes-button > button');
    await expect(buttons[2].getBoundingClientRect().top).toBeGreaterThan(buttons[0].getBoundingClientRect().top);
    await expect(buttons[0].getBoundingClientRect().width).toBe(buttons[2].getBoundingClientRect().width);
  },
};
