import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, userEvent } from 'storybook/test';
import { Heart } from '../../icons.js';
import type { GrantCodesButton } from './button.component.js';
import './button.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-button');

type StoryArgs = Partial<GrantCodesButton> & { text: string };

const control = (root: HTMLElement, index = 0): HTMLElement => {
  const element = root.querySelectorAll<HTMLElement>('grantcodes-button > :is(button, a)')[index];
  if (!element) throw new Error('Expected a button or link inside grantcodes-button');
  return element;
};

const heart = unsafeSVG(Heart);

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
 * An inline SVG with text keeps the text button's height. An icon-only button is one `<svg>` and
 * an `aria-label` (or `aria-labelledby`): square, or a circle with `round`.
 */
export const Icon = {
  render: () => html`
    ${(['sm', 'md', 'lg'] as const).map(
      (size) => html`
        <div style="display: flex; gap: var(--g-spacing-sm); align-items: center; margin-block-end: var(--g-spacing-sm)">
          <grantcodes-button size=${size}><button type="button">Like</button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button">${heart} Like</button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button">Like ${heart}</button></grantcodes-button>
          <grantcodes-button size=${size}><button type="button" aria-label="Like">${heart}</button></grantcodes-button>
          <grantcodes-button size=${size} round variant="outline"><button type="button" aria-label="Like">${heart}</button></grantcodes-button>
        </div>
      `,
    )}
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    for (const row of [0, 1, 2]) {
      const [text, leading, trailing, iconOnly, round] = [0, 1, 2, 3, 4].map((index) =>
        control(canvasElement, row * 5 + index),
      );
      for (const withIcon of [leading, trailing]) {
        await expect(withIcon).toHaveAccessibleName('Like');
        await expect(withIcon.offsetWidth).toBeGreaterThan(withIcon.offsetHeight);
        await expect(withIcon.offsetHeight).toBe(text.offsetHeight);
      }
      const padding = getComputedStyle(leading);
      await expect(parseFloat(padding.paddingInlineStart)).toBeLessThan(parseFloat(padding.paddingInlineEnd));
      for (const square of [iconOnly, round]) {
        await expect(square).toHaveAccessibleName('Like');
        await expect(square.offsetWidth).toBe(square.offsetHeight);
      }
      await expect(parseFloat(getComputedStyle(round).borderTopLeftRadius)).toBeGreaterThanOrEqual(round.offsetWidth / 2);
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
