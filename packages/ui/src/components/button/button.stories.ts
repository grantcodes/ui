import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, userEvent } from 'storybook/test';
import { Heart } from '../../icons.js';
import type { GrantCodesButton } from './button.component.js';
import './button.js';
import '../icon/icon.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-button');

type StoryArgs = Partial<GrantCodesButton> & { text: string };

const control = (root: HTMLElement, index = 0): HTMLElement => {
  const element = root.querySelectorAll<HTMLElement>('grantcodes-button > :is(button, a)')[index];
  if (!element) throw new Error('Expected a button or link inside grantcodes-button');
  return element;
};

const heart = unsafeSVG(Heart);
const svg = (attributes: string) => unsafeSVG(Heart.replace('<svg', `<svg ${attributes}`));
const sizes = ['sm', 'md', 'lg'] as const;
const padding = (element: HTMLElement) => {
  const style = getComputedStyle(element);
  return { start: parseFloat(style.paddingInlineStart), end: parseFloat(style.paddingInlineEnd) };
};

const render = ({ text, ...props }: StoryArgs) => html`
  <grantcodes-button
    variant=${props.variant ?? nothing}
    color=${props.color ?? nothing}
    size=${props.size ?? nothing}
    ?block=${props.block}
    ?round=${props.round}
  >
    <button type="button">${text}</button>
  </grantcodes-button>
`;

const meta = {
  title: 'Components/Button',
  component: 'grantcodes-button',
  args: { ...args, text: 'Button label' },
  argTypes: { ...argTypes, text: { control: 'text', description: 'Text of the inner button' } },
  render,
  parameters: { actions: { handles: events } },
};

export default meta;

/** The tag only styles the native button you write inside it. */
export const Button = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = control(canvasElement);
    await expect(button.closest('grantcodes-button')?.shadowRoot).toBeNull();
    await expect(getComputedStyle(button).cursor).toBe('pointer');
    button.focus();
    await expect(button).toHaveFocus();
  },
};

/**
 * An icon (`grantcodes-icon` or `<svg>`) beside text keeps the text button's height. An icon at
 * an end trims that end's padding; beside bare text one icon trims both, so wrap the text in a
 * `<span>` for exact padding.
 */
export const Icon = {
  render: () => html`
    ${sizes.map(
      (size) => html`
        <div style="display: flex; gap: var(--g-spacing-sm); align-items: center; margin-block-end: var(--g-spacing-sm)">
          <grantcodes-button size=${size}><button type="button">Like</button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button"><grantcodes-icon aria-hidden="true">${heart}</grantcodes-icon> Like</button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button">Like ${svg('aria-hidden="true"')}</button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button">${svg('aria-hidden="true"')}<span>Like</span></button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button"><span>Like</span><grantcodes-icon aria-hidden="true">${heart}</grantcodes-icon></button></grantcodes-button>
        </div>
      `,
    )}
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    for (const row of sizes.keys()) {
      const [text, leading, trailing, spanLeading, spanTrailing] = [0, 1, 2, 3, 4].map((index) =>
        control(canvasElement, row * 5 + index),
      );
      for (const withIcon of [leading, trailing, spanLeading, spanTrailing]) {
        await expect(withIcon).toHaveAccessibleName('Like');
        await expect(withIcon.offsetWidth).toBeGreaterThan(withIcon.offsetHeight);
        await expect(withIcon.offsetHeight).toBe(text.offsetHeight);
      }
      const full = padding(text).start;
      await expect(padding(spanLeading).start).toBeLessThan(full);
      await expect(padding(spanLeading).end).toBe(full);
      await expect(padding(spanTrailing).start).toBe(full);
      await expect(padding(spanTrailing).end).toBeLessThan(full);
    }
  },
};

/**
 * An icon-only button holds one labelled icon, `<grantcodes-icon role="img" aria-label="…">` or
 * `<svg role="img" aria-label="…">`, which names the button. It is square, or a circle with `round`.
 */
export const IconOnly = {
  render: () => html`
    ${sizes.map(
      (size) => html`
        <div style="display: flex; gap: var(--g-spacing-sm); align-items: center; margin-block-end: var(--g-spacing-sm)">
          <grantcodes-button size=${size}><button type="button"><grantcodes-icon role="img" aria-label="Like">${heart}</grantcodes-icon></button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button">${svg('role="img" aria-label="Like"')}</button></grantcodes-button>
          <grantcodes-button size=${size} round variant="outline"><button type="button"><grantcodes-icon role="img" aria-label="Like">${heart}</grantcodes-icon></button></grantcodes-button>
          <grantcodes-button size=${size} round variant="outline"><button type="button">${svg('role="img" aria-label="Like"')}</button></grantcodes-button>
        </div>
      `,
    )}
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    for (const index of [...sizes.keys()].flatMap((row) => [0, 1, 2, 3].map((column) => row * 4 + column))) {
      const button = control(canvasElement, index);
      await expect(button).not.toHaveAttribute('aria-label');
      await expect(button).toHaveAccessibleName('Like');
      await expect(button.offsetWidth).toBe(button.offsetHeight);
      const icon = button.querySelector(':is(grantcodes-icon, svg)')?.getBoundingClientRect();
      await expect(icon?.width).toBeCloseTo(parseFloat(getComputedStyle(button).fontSize), 1);
      await expect(icon?.height).toBe(icon?.width);
      if (index % 4 > 1) {
        await expect(parseFloat(getComputedStyle(button).borderTopLeftRadius)).toBeGreaterThanOrEqual(button.offsetWidth / 2);
      }
    }
  },
};

export const Small = { args: { size: 'sm', text: 'Small' } };

export const Large = { args: { size: 'lg', text: 'Large' } };

export const Ghost = { args: { variant: 'ghost', color: 'neutral' } };

export const OutlineDanger = { args: { variant: 'outline', color: 'danger', text: 'Delete' } };

/** A disabled button, and a disabled link (no `href`, `aria-disabled`). */
export const Disabled = {
  render: () => html`
    <grantcodes-button><button type="button" disabled>Disabled</button></grantcodes-button>
    <grantcodes-button><a aria-disabled="true">Disabled link</a></grantcodes-button>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(control(canvasElement)).toBeDisabled();
    await expect(getComputedStyle(control(canvasElement, 1)).cursor).toBe('not-allowed');
  },
};

/** A link styled as a button, with any link attribute. */
export const AsLink = {
  render: () => html`<grantcodes-button><a href="https://example.com" target="_blank" rel="noopener">Link button</a></grantcodes-button>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const link = control(canvasElement);
    link.focus();
    await expect(link).toHaveFocus();
    await expect(getComputedStyle(link).textDecorationLine).toBe('none');
  },
};

export const Block = {
  args: { block: true, text: 'Save changes' },
  render: (storyArgs: StoryArgs) => html`<div style="inline-size: 20rem">${render(storyArgs)}</div>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = control(canvasElement);
    await expect(button.getBoundingClientRect().width).toBe(button.closest('div')!.getBoundingClientRect().width);
  },
};

/** Native attributes need no props: form association, invoker commands and popover targets. */
export const NativeAttributes = {
  render: () => html`
    <form id="button-form"><input name="query" aria-label="Query" /></form>
    <grantcodes-button><button type="submit" form="button-form" name="action" value="search">Search</button></grantcodes-button>
    <grantcodes-button><button type="button" commandfor="button-dialog" command="show-modal">Open dialog</button></grantcodes-button>
    <dialog id="button-dialog">
      <grantcodes-button><button type="button" commandfor="button-dialog" command="close">Close</button></grantcodes-button>
    </dialog>
    <grantcodes-button><button type="button" popovertarget="button-popover">Toggle popover</button></grantcodes-button>
    <div id="button-popover" popover>Opened by popovertarget.</div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const form = canvasElement.querySelector('form')!;
    const submissions: (FormDataEntryValue | null)[] = [];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submissions.push(new FormData(form, event.submitter).get('action'));
    });
    await userEvent.click(control(canvasElement, 0));
    await expect(submissions).toEqual(['search']);

    const dialog = canvasElement.querySelector('dialog')!;
    await userEvent.click(control(canvasElement, 1));
    await expect(dialog.open).toBe(true);
    await userEvent.click(control(canvasElement, 2));
    await expect(dialog.open).toBe(false);

    const popover = canvasElement.querySelector<HTMLElement>('[popover]')!;
    await userEvent.click(control(canvasElement, 3));
    await expect(popover.matches(':popover-open')).toBe(true);
    popover.hidePopover();
  },
};
