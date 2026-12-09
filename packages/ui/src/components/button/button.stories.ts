import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import { nothing } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { expect, userEvent } from 'storybook/test';
import { ArrowRight, Heart } from '../../icons.js';
import type { GrantCodesButton } from './button.component.js';
import './button.js';
import '../icon/icon.js';

const { events, args, argTypes, template } = getStorybookHelpers('grantcodes-button');

const ICONS = { none: '', heart: Heart, arrow: ArrowRight };

interface StoryArgs extends Record<string, unknown> {
  label: string;
  icon: keyof typeof ICONS;
  iconPosition: 'start' | 'end';
}

const getButton = (root: HTMLElement): GrantCodesButton => {
  const button = root.querySelector<GrantCodesButton>('grantcodes-button');
  if (!button) throw new Error('Expected a grantcodes-button');
  return button;
};

const innerButton = (host: GrantCodesButton): HTMLElement => {
  const element = host.shadowRoot?.querySelector<HTMLElement>('.button');
  if (!element) throw new Error('Expected an inner button');
  return element;
};

/** Focusing the host from script lands on the native control and shows the focus ring. */
const expectScriptFocus = async (host: GrantCodesButton, localName: string) => {
  await host.updateComplete;
  host.focus();
  const inner = innerButton(host);
  await expect(inner.localName).toBe(localName);
  await expect(host.shadowRoot?.activeElement).toBe(inner);
  await expect(inner.matches(':focus-visible')).toBe(true);
  inner.blur();
};

const getIcon = (host: GrantCodesButton): Element => {
  const icon = host.querySelector('grantcodes-icon');
  if (!icon) throw new Error('Expected a grantcodes-icon');
  return icon;
};

const meta = {
  title: 'Components/Button',
  component: 'grantcodes-button',
  args: {
    ...args,
    label: 'Button label',
    icon: 'none',
    iconPosition: 'start',
  },
  argTypes: {
    ...argTypes,
    label: { control: 'text', description: 'Slotted label text' },
    icon: { control: 'select', options: Object.keys(ICONS), description: 'Slotted icon' },
    iconPosition: { control: 'radio', options: ['start', 'end'], description: 'Slotted icon side' },
  },
  render: ({ label, icon, iconPosition, ...buttonArgs }: StoryArgs) => {
    const svg = ICONS[icon];
    const iconTemplate = svg
      ? html`<grantcodes-icon
          slot=${label ? iconPosition : nothing}
          role=${label ? nothing : 'img'}
          aria-hidden=${label ? 'true' : nothing}
          aria-label=${label ? nothing : 'Like'}
          >${unsafeHTML(svg)}</grantcodes-icon
        >`
      : nothing;

    return template(buttonArgs, html`${iconTemplate}${label}`);
  },
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

/**
 * Default button with standard appearance.
 */
export const Button = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    const inner = innerButton(button);
    const width = inner.getBoundingClientRect().width;
    const slots = button.shadowRoot!.querySelectorAll<HTMLSlotElement>('slot[name]');
    for (const slot of slots) slot.style.display = 'none';
    await expect(inner.getBoundingClientRect().width).toBe(width);
    for (const slot of slots) slot.style.removeProperty('display');
    await expectScriptFocus(button, 'button');
  },
};

/**
 * An icon as the only content. The button takes the block padding on both
 * inline edges, so it renders square at every size.
 */
export const IconOnly = {
  args: { label: '', icon: 'heart' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    await expect(button).not.toHaveAttribute('icon-only');
    await expect(innerButton(button)).toHaveAccessibleName('Like');
    const inner = innerButton(button);
    await expect(inner.offsetWidth).toBe(inner.offsetHeight);
  },
};

/**
 * A leading icon pulls halfway into the start padding and keeps a gap before
 * the label.
 */
export const IconStart = {
  args: { label: 'Like', icon: 'heart', iconPosition: 'start' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    await expect(getIcon(button)).toHaveAttribute('slot', 'start');
    await expect(button).not.toHaveAttribute('icon-only');
    const style = getComputedStyle(innerButton(button));
    const start = Number.parseFloat(style.paddingInlineStart);
    await expect(start).toBeGreaterThan(Number.parseFloat(style.paddingBlockStart));
    await expect(start).toBeLessThan(Number.parseFloat(style.paddingInlineEnd));
    const label = innerButton(button).querySelector('span')!;
    await expect(
      label.getBoundingClientRect().left - getIcon(button).getBoundingClientRect().right,
    ).toBeCloseTo(Number.parseFloat(style.columnGap), 1);
  },
};

/**
 * A trailing icon pulls halfway into the end padding instead.
 */
export const IconEnd = {
  args: { label: 'Next', icon: 'arrow', iconPosition: 'end' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    await expect(getIcon(button)).toHaveAttribute('slot', 'end');
    await expect(button).not.toHaveAttribute('icon-only');
    const style = getComputedStyle(innerButton(button));
    const end = Number.parseFloat(style.paddingInlineEnd);
    await expect(end).toBeGreaterThan(Number.parseFloat(style.paddingBlockStart));
    await expect(end).toBeLessThan(Number.parseFloat(style.paddingInlineStart));
    const label = innerButton(button).querySelector('span')!;
    await expect(
      getIcon(button).getBoundingClientRect().left - label.getBoundingClientRect().right,
    ).toBeCloseTo(Number.parseFloat(style.columnGap), 1);
  },
};

export const StartAndEnd = {
  render: () => html`
    <grantcodes-button href="/messages">
      <span slot="start">New</span>Messages<span slot="end">3</span>
    </grantcodes-button>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    const inner = innerButton(button);
    await expect(inner.localName).toBe('a');
    await expect(inner).toHaveAccessibleName('New Messages 3');
    const start = button.querySelector<HTMLElement>('[slot="start"]')!;
    const end = button.querySelector<HTMLElement>('[slot="end"]')!;
    const style = getComputedStyle(inner);
    const padding = style.paddingInlineStart;
    await expect(padding).toBe(style.paddingInlineEnd);
    const label = inner.querySelector('span')!;
    await expect(
      label.getBoundingClientRect().left - start.getBoundingClientRect().right,
    ).toBeCloseTo(Number.parseFloat(style.columnGap), 1);
    await expect(
      end.getBoundingClientRect().left - label.getBoundingClientRect().right,
    ).toBeCloseTo(Number.parseFloat(style.columnGap), 1);
  },
};

/**
 * A width-constrained button shrinks its label, so slotted content can truncate
 * itself while the end slot stays inside the button.
 */
export const LongLabel = {
  render: () => html`
    <grantcodes-button
      href="/channels/long"
      size="lg"
      style="display: grid; grid-template-columns: minmax(0, 1fr); inline-size: 16rem"
    >
      <span style="display: block; overflow-x: clip; text-overflow: ellipsis; white-space: nowrap"
        >A really quite long channel name that overflows the button</span
      >
      <span slot="end">12</span>
    </grantcodes-button>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    const inner = innerButton(button).getBoundingClientRect();
    const name = button.querySelector<HTMLElement>('span:not([slot])')!;
    const end = button.querySelector<HTMLElement>('[slot="end"]')!.getBoundingClientRect();
    await expect(inner.right).toBeLessThanOrEqual(button.getBoundingClientRect().right);
    await expect(end.right).toBeLessThanOrEqual(inner.right);
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
  },
};

/**
 * Small size, with a smaller icon gap.
 */
export const Small = {
  args: { size: 'sm', label: 'Small' },
};

/**
 * Large size with wider inline padding.
 */
export const Large = {
  args: { size: 'lg', label: 'Large' },
};

/**
 * Ghost variant, a label-only alternative to the default fill.
 */
export const Ghost = {
  args: { variant: 'ghost', color: 'neutral' },
};

/**
 * Outline variant in the danger colour.
 */
export const OutlineDanger = {
  args: { variant: 'outline', color: 'danger', label: 'Delete' },
};

/**
 * Disabled button that cannot be interacted with.
 * The button will not respond to clicks when disabled.
 */
export const Disabled = {
  args: { disabled: true },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    button.focus();
    await expect(button.shadowRoot?.activeElement).toBeNull();
    await expect(document.activeElement).not.toBe(button);
  },
};

/**
 * Button rendered as a link (anchor tag).
 * Useful for navigation actions that look like buttons.
 */
export const AsLink = {
  args: { href: 'https://example.com', label: 'Link button' },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expectScriptFocus(getButton(canvasElement), 'a');
  },
};

/**
 * Submit button for forms.
 */
export const Submit = {
  args: { type: 'submit', label: 'Submit' },
};

/**
 * Enter in a field submits the form once, with the button as submitter, like a native default button.
 */
export const ImplicitSubmission = {
  render: () => html`
    <form>
      <input name="query" aria-label="Query" />
      <grantcodes-button type="submit" name="action" value="search">Search</grantcodes-button>
    </form>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const form = canvasElement.querySelector('form')!;
    await getButton(canvasElement).updateComplete;
    const submissions: (FormDataEntryValue | null)[] = [];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submissions.push(new FormData(form).get('action'));
    });
    await userEvent.type(form.querySelector('input')!, 'lit{Enter}');
    await expect(submissions).toEqual(['search']);
  },
};

/**
 * `round` gives the button fully rounded ends; icon-only buttons become circles at every
 * size, in link mode too.
 */
export const Round = {
  render: () => html`
    <div style="display: flex; gap: var(--g-spacing-sm); align-items: center">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`<grantcodes-button round size=${size} variant="outline" color="neutral">
          <grantcodes-icon role="img" aria-label="Like">${unsafeHTML(Heart)}</grantcodes-icon>
        </grantcodes-button>`,
      )}
      <grantcodes-button round href="#round">
        <grantcodes-icon role="img" aria-label="Next">${unsafeHTML(ArrowRight)}</grantcodes-icon>
      </grantcodes-button>
      <grantcodes-button round>Rounded label</grantcodes-button>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const buttons = [...canvasElement.querySelectorAll<GrantCodesButton>('grantcodes-button')];
    await Promise.all(buttons.map((button) => button.updateComplete));
    for (const button of buttons) {
      const inner = innerButton(button);
      const radius = Number.parseFloat(getComputedStyle(inner).borderStartStartRadius);
      await expect(radius).toBeGreaterThanOrEqual(inner.offsetHeight / 2);
      if (button.querySelector(':scope > grantcodes-icon')) {
        await expect(inner.offsetWidth).toBe(inner.offsetHeight);
      }
    }
  },
};

/**
 * `block` stretches the button to the inline size of its container.
 */
export const Block = {
  args: { block: true, label: 'Save changes' },
  render: (args: StoryArgs) => html`<div style="inline-size: 20rem">${meta.render(args)}</div>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const button = getButton(canvasElement);
    await button.updateComplete;
    await expect(innerButton(button).getBoundingClientRect().width).toBe(
      button.parentElement!.getBoundingClientRect().width,
    );
  },
};
