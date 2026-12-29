import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, userEvent } from 'storybook/test';
import { ArrowLeft, Heart, Menu, X } from '../../icons.js';
import '../avatar/avatar.js';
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
    flush=${props.flush || nothing}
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
 * An icon beside text keeps the button's height and trims the padding on its end (both ends
 * beside bare text; wrap the text in a `<span>` to trim one). A button whose only child is a
 * labelled icon or an avatar is square, or a circle with `round`.
 */
export const Icon = {
  render: () => html`
    <div style="display: flex; gap: var(--g-spacing-sm); align-items: center">
      <grantcodes-button><button type="button">Like</button></grantcodes-button>
      <grantcodes-button><button type="button"><grantcodes-icon aria-hidden="true">${heart}</grantcodes-icon><span>Like</span></button></grantcodes-button>
      <grantcodes-button><button type="button"><grantcodes-icon role="img" aria-label="Like">${heart}</grantcodes-icon></button></grantcodes-button>
      <grantcodes-button round variant="outline"><button type="button"><grantcodes-icon role="img" aria-label="Like">${heart}</grantcodes-icon></button></grantcodes-button>
      <grantcodes-button round variant="ghost"><button type="button"><grantcodes-avatar name="Ada Lovelace"></grantcodes-avatar></button></grantcodes-button>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [text, withIcon, iconOnly, round, avatar] = [0, 1, 2, 3, 4].map((index) => control(canvasElement, index));
    await expect(withIcon.offsetWidth).toBeGreaterThan(withIcon.offsetHeight);
    await expect(withIcon.offsetHeight).toBe(text.offsetHeight);
    await expect(getComputedStyle(withIcon).paddingInlineEnd).toBe(getComputedStyle(text).paddingInlineEnd);
    for (const square of [iconOnly, round]) {
      await expect(square).toHaveAccessibleName('Like');
      await expect(square.offsetWidth).toBe(square.offsetHeight);
    }
    await expect(avatar.offsetWidth).toBe(avatar.offsetHeight);
  },
};

/** The left and right edges of an element's content box. */
const contentEdges = (element: Element) => {
  const box = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const px = (value: string) => Number.parseFloat(value);
  return {
    left: box.left + px(style.borderLeftWidth) + px(style.paddingLeft),
    right: box.right - px(style.borderRightWidth) - px(style.paddingRight),
  };
};

const rowStyle =
  'display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; padding: var(--g-spacing-md); border: 1px dashed var(--g-color-border-default)';

/**
 * `flush="start|end|both"` pulls that end out by its padding and border, so a ghost or icon
 * button at the start or end of a row lines its icon or text up with the content beside it. The
 * hover fill and focus ring reach past the edge.
 */
export const Flush = {
  render: () => html`
    <div style="display: grid; gap: var(--g-spacing-md); max-inline-size: 24rem">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`
          <div data-row=${size} style=${rowStyle}>
            <grantcodes-button variant="ghost" color="neutral" size=${size} flush="start"><button type="button"><grantcodes-icon role="img" aria-label="Menu">${unsafeSVG(Menu)}</grantcodes-icon></button></grantcodes-button>
            <grantcodes-button variant="ghost" color="neutral" size=${size} flush="end"><button type="button"><grantcodes-icon role="img" aria-label="Close">${unsafeSVG(X)}</grantcodes-icon></button></grantcodes-button>
            <p style="flex-basis: 100%; margin: 0">The icons line up with this text (${size}).</p>
          </div>
        `,
      )}
      <div data-row="text" style=${rowStyle}>
        <grantcodes-button variant="ghost" flush="start"><button type="button">Back</button></grantcodes-button>
        <grantcodes-button variant="ghost" flush="end"><button type="button"><grantcodes-icon aria-hidden="true">${unsafeSVG(ArrowLeft)}</grantcodes-icon><span>Undo</span></button></grantcodes-button>
        <p style="flex-basis: 100%; margin: 0">Text buttons line up too.</p>
      </div>
      <div data-row="none" style=${rowStyle}>
        <grantcodes-button variant="ghost" color="neutral"><button type="button"><grantcodes-icon role="img" aria-label="Menu">${unsafeSVG(Menu)}</grantcodes-icon></button></grantcodes-button>
        <p style="flex-basis: 100%; margin: 0">Without flush the icon sits inside its padding.</p>
      </div>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const row = (name: string) => canvasElement.querySelector(`[data-row="${name}"]`)!;
    for (const size of ['sm', 'md', 'lg']) {
      const edges = contentEdges(row(size));
      const [start, end] = row(size).querySelectorAll('grantcodes-icon');
      await expect(Math.abs(start.getBoundingClientRect().left - edges.left)).toBeLessThanOrEqual(1);
      await expect(Math.abs(end.getBoundingClientRect().right - edges.right)).toBeLessThanOrEqual(1);
    }

    const textRow = row('text');
    const edges = contentEdges(textRow);
    const range = document.createRange();
    range.selectNodeContents(textRow.querySelector('button')!);
    await expect(Math.abs(range.getBoundingClientRect().left - edges.left)).toBeLessThanOrEqual(1);
    range.selectNodeContents(textRow.querySelector('span')!);
    await expect(Math.abs(range.getBoundingClientRect().right - edges.right)).toBeLessThanOrEqual(1);

    // Flush only moves the control; an icon-only one stays square.
    const flush = control(canvasElement, 2);
    await expect(flush.offsetWidth).toBe(flush.offsetHeight);

    const plain = row('none');
    const plainEdges = contentEdges(plain);
    await expect(Math.abs(plain.querySelector('button')!.getBoundingClientRect().left - plainEdges.left)).toBeLessThanOrEqual(1);
    await expect(plain.querySelector('grantcodes-icon')!.getBoundingClientRect().left - plainEdges.left).toBeGreaterThan(4);
  },
};

export const Small = { args: { size: 'sm', text: 'Small' } };

export const Large = { args: { size: 'lg', text: 'Large' } };

export const Ghost = { args: { variant: 'ghost', color: 'neutral' } };

/** Outline and ghost text uses the content-tier outline token, not the fill, to keep AA contrast. */
export const OutlineDanger = {
  args: { variant: 'outline', color: 'danger', text: 'Delete' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = control(canvasElement);
    const probe = document.createElement('span');
    probe.style.color = 'var(--g-button-danger-color-outline)';
    canvasElement.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    await expect(getComputedStyle(button).color).toBe(expected);
    await expect(getComputedStyle(button).borderTopColor).toBe(expected);
  },
};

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
