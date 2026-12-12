import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, userEvent } from 'storybook/test';
import { ArrowRight, Heart } from '../../icons.js';
import type { GrantCodesButton } from './button.component.js';
import './button.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-button');

const ICONS = { none: '', heart: Heart, arrow: ArrowRight };

type StoryArgs = Partial<Omit<GrantCodesButton, 'icon'>> & {
  text: string;
  icon: keyof typeof ICONS;
};

const getButton = (root: HTMLElement, index = 0): GrantCodesButton => {
  const button = root.querySelectorAll<GrantCodesButton>('grantcodes-button')[index];
  if (!button) throw new Error('Expected a grantcodes-button');
  return button;
};

const control = (host: GrantCodesButton): HTMLElement => {
  const element = host.querySelector<HTMLElement>(':scope > :is(button, a)');
  if (!element) throw new Error('Expected a rendered button or link');
  return element;
};

/** Strips the rendered control back to the server-sent text, as the host looks before hydration. */
const dehydrate = (host: GrantCodesButton) => {
  const text = host.text;
  host.removeAttribute('hydrated');
  host.replaceChildren(text);
};

// Primitives own their children, so text is a property, never a Lit child: Lit would lose its
// markers when Elena re-renders.
const render = ({ text, icon, ...props }: StoryArgs) => html`
  <grantcodes-button
    variant=${props.variant ?? nothing}
    color=${props.color ?? nothing}
    size=${props.size ?? nothing}
    ?block=${props.block}
    ?round=${props.round}
    ?disabled=${props.disabled}
    href=${props.href || nothing}
    type=${props.type ?? nothing}
    label=${props.label || nothing}
    icon=${ICONS[icon] || nothing}
    .text=${text}
  ></grantcodes-button>
`;

const meta = {
  title: 'Components/Button',
  component: 'grantcodes-button',
  args: { ...args, text: 'Button label', icon: 'none' },
  argTypes: {
    ...argTypes,
    text: { control: 'text', description: 'Button text (the `text` property)' },
    icon: { control: 'select', options: Object.keys(ICONS), description: 'SVG for the `icon` property' },
  },
  render,
  parameters: { actions: { handles: events } },
};

export default meta;

export const Button = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = getButton(canvasElement);
    await expect(host.shadowRoot).toBeNull();
    await expect(control(host).localName).toBe('button');
    host.focus();
    await expect(document.activeElement).toBe(control(host));
  },
};

/**
 * Before hydration the host itself carries the button's box, so the page does not shift when
 * the script loads.
 */
export const PreHydration = {
  render: () => html`
    <div style="display: flex; gap: var(--g-spacing-sm); align-items: center">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`<grantcodes-button size=${size} .text=${'Save'}></grantcodes-button>`,
      )}
      <grantcodes-button variant="outline" .text=${'Cancel'}></grantcodes-button>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    for (const host of canvasElement.querySelectorAll<GrantCodesButton>('grantcodes-button')) {
      const hydrated = host.getBoundingClientRect();
      const styles = getComputedStyle(control(host));
      const look = [styles.backgroundColor, styles.color, styles.borderColor, styles.fontSize];
      dehydrate(host);
      const before = host.getBoundingClientRect();
      const hostStyles = getComputedStyle(host);
      await expect(before.width).toBeCloseTo(hydrated.width, 0);
      await expect(before.height).toBeCloseTo(hydrated.height, 0);
      await expect([
        hostStyles.backgroundColor,
        hostStyles.color,
        hostStyles.borderColor,
        hostStyles.fontSize,
      ]).toEqual(look);
    }
  },
};

/** An icon before the text; with no text, the button is square and needs `label`. */
export const Icon = {
  render: () => html`
    <div style="display: flex; gap: var(--g-spacing-sm); align-items: center">
      <grantcodes-button icon=${Heart} .text=${'Like'}></grantcodes-button>
      <grantcodes-button icon=${Heart} label="Like"></grantcodes-button>
      <grantcodes-button icon=${Heart} label="Like" round variant="outline"></grantcodes-button>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(control(getButton(canvasElement))).toHaveAccessibleName('Like');
    for (const index of [1, 2]) {
      const square = control(getButton(canvasElement, index));
      await expect(square).toHaveAccessibleName('Like');
      await expect(square.offsetWidth).toBe(square.offsetHeight);
    }
  },
};

export const Small = { args: { size: 'sm', text: 'Small' } };

export const Large = { args: { size: 'lg', text: 'Large' } };

export const Ghost = { args: { variant: 'ghost', color: 'neutral' } };

export const OutlineDanger = { args: { variant: 'outline', color: 'danger', text: 'Delete' } };

export const Disabled = {
  args: { disabled: true },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = getButton(canvasElement);
    await expect(control(host)).toBeDisabled();
    host.focus();
    await expect(document.activeElement).not.toBe(control(host));
  },
};

export const AsLink = {
  args: { href: 'https://example.com', text: 'Link button' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = getButton(canvasElement);
    await expect(control(host).localName).toBe('a');
    host.focus();
    await expect(control(host)).toHaveFocus();
  },
};

export const Block = {
  args: { block: true, text: 'Save changes' },
  render: (storyArgs: StoryArgs) => html`<div style="inline-size: 20rem">${render(storyArgs)}</div>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = getButton(canvasElement);
    await expect(control(host).getBoundingClientRect().width).toBe(
      host.parentElement!.getBoundingClientRect().width,
    );
  },
};

/** The rendered control is a real submit button: click and Enter submit with its name and value. */
export const Submit = {
  render: () => html`
    <form>
      <input name="query" aria-label="Query" />
      <grantcodes-button type="submit" name="action" value="search" .text=${'Search'}></grantcodes-button>
    </form>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const form = canvasElement.querySelector('form')!;
    const submissions: (FormDataEntryValue | null)[] = [];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submissions.push(new FormData(form, event.submitter).get('action'));
    });
    await userEvent.type(form.querySelector('input')!, 'elena{Enter}');
    await userEvent.click(control(getButton(canvasElement)));
    await expect(submissions).toEqual(['search', 'search']);
  },
};

/** A disabled fieldset disables the button, and `form` associates a button outside its form. */
export const FormAssociation = {
  render: () => html`
    <form id="outside-form">
      <fieldset disabled>
        <grantcodes-button type="submit" .text=${'In disabled fieldset'}></grantcodes-button>
      </fieldset>
    </form>
    <grantcodes-button type="submit" form="outside-form" .text=${'Outside the form'}></grantcodes-button>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const form = canvasElement.querySelector('form')!;
    const inside = control(getButton(canvasElement, 0)) as HTMLButtonElement;
    const outside = control(getButton(canvasElement, 1)) as HTMLButtonElement;
    await expect(inside.matches(':disabled')).toBe(true);
    await expect(outside.form).toBe(form);
    let submitted = 0;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitted++;
    });
    await userEvent.click(outside);
    await expect(submitted).toBe(1);
  },
};

/** Invoker commands and popover targets resolve, because the button is in the same tree as its target. */
export const Invokers = {
  render: () => html`
    <grantcodes-button commandfor="button-dialog" command="show-modal" .text=${'Open dialog'}></grantcodes-button>
    <dialog id="button-dialog">
      <p>Opened by commandfor.</p>
      <grantcodes-button commandfor="button-dialog" command="close" .text=${'Close'}></grantcodes-button>
    </dialog>
    <grantcodes-button popovertarget="button-popover" .text=${'Toggle popover'}></grantcodes-button>
    <div id="button-popover" popover>Opened by popovertarget.</div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const dialog = canvasElement.querySelector('dialog')!;
    const popover = canvasElement.querySelector<HTMLElement>('[popover]')!;
    await userEvent.click(control(getButton(canvasElement, 0)));
    await expect(dialog.open).toBe(true);
    await userEvent.click(control(getButton(canvasElement, 1)));
    await expect(dialog.open).toBe(false);
    await userEvent.click(control(getButton(canvasElement, 2)));
    await expect(popover.matches(':popover-open')).toBe(true);
    popover.hidePopover();
  },
};
