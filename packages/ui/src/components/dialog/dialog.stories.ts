import { html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { expect, userEvent, waitFor } from 'storybook/test';
import { X } from '../../icons.js';
import type { GrantCodesDialog } from './dialog.component.js';
import './dialog.js';
import '../button/button.js';
import '../button-group/button-group.js';
import '../form-field/form-field.js';

const meta = {
  title: 'Components/Dialog',
  component: 'grantcodes-dialog',
  decorators: [(story: () => unknown) => html`<div style="min-height: 300px">${story()}</div>`],
};

export default meta;

const dialog = (id: string, content: unknown, attrs = { open: true }) => html`
  <grantcodes-button><button type="button" commandfor=${id} command="show-modal">Open dialog</button></grantcodes-button>
  <grantcodes-dialog ?open=${attrs.open}>
    <dialog id=${id} closedby="any">
      <header slot="header">
        <h2>Dialog header</h2>
        <grantcodes-button variant="ghost" color="neutral"><button type="button" commandfor=${id} command="close"><grantcodes-icon role="img" aria-label="Close">${unsafeSVG(X)}</grantcodes-icon></button></grantcodes-button>
      </header>
      ${content}
      <footer slot="footer">
        <grantcodes-button-group aria-label="Dialog actions">
          <grantcodes-button><button type="button" commandfor=${id} command="close">Cancel</button></grantcodes-button>
          <grantcodes-button><button type="button" commandfor=${id} command="close">OK</button></grantcodes-button>
        </grantcodes-button-group>
      </footer>
    </dialog>
  </grantcodes-dialog>
`;

/** Header, content and footer actions; Open dialog reopens it after closing. */
export const Dialog = {
  render: () => dialog('story-dialog', html`<p>This is the content of the dialog.</p>`),
};

/**
 * Opened and closed by invoker buttons; `open` and `toggle` follow every route. Its play function
 * opens and closes the dialog, so it flashes when the story loads.
 */
export const OpenAndClose = {
  render: () => dialog('open-close-dialog', html`<p>This is the content of the dialog.</p>`, { open: false }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const host = canvasElement.querySelector<GrantCodesDialog>('grantcodes-dialog')!;
    const native = host.dialog!;
    const toggles: boolean[] = [];
    host.addEventListener('toggle', (event: Event) => {
      if (event instanceof CustomEvent) toggles.push(event.detail.open);
    });

    await userEvent.click(canvasElement.querySelector('grantcodes-button > button')!);
    await expect(native.open).toBe(true);
    await expect(native.matches(':modal')).toBe(true);
    await expect(native).toHaveAccessibleName('Dialog header');
    await waitFor(() => expect(host.open).toBe(true));

    // Synthetic key events skip default actions; requestClose() is what Escape runs.
    native.requestClose();
    await waitFor(() => expect(host.open).toBe(false));

    host.open = true;
    await waitFor(() => expect(native.open).toBe(true));
    await userEvent.click(native.querySelector('[slot="header"] button')!);
    await waitFor(() => expect(native.open).toBe(false));
    await waitFor(() => expect(toggles).toEqual([true, false, true, false]));
  },
};

/** Without header or footer the content is all there is. */
export const ContentOnly = {
  render: () => html`
    <grantcodes-dialog open>
      <dialog aria-label="Dialog details"><p>No header or footer, so neither bar is drawn.</p></dialog>
    </grantcodes-dialog>
  `,
};

/** Long content scrolls inside the dialog while the header and footer stay in view. */
export const LongContent = {
  render: () =>
    dialog(
      'long-dialog',
      Array.from({ length: 30 }, (_, index) => html`<p>Long dialog content paragraph ${index + 1}.</p>`),
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const native = canvasElement.querySelector<GrantCodesDialog>('grantcodes-dialog')!.dialog!;
    await waitFor(() => expect(native.open).toBe(true));
    await expect(native.scrollHeight).toBeGreaterThan(native.clientHeight);
    native.scrollTop = native.scrollHeight;
    const box = native.getBoundingClientRect();
    const header = native.querySelector('[slot="header"]')!.getBoundingClientRect();
    const footer = native.querySelector('[slot="footer"]')!.getBoundingClientRect();
    await expect(header.top).toBeCloseTo(box.top + 1, 0);
    await expect(footer.bottom).toBeCloseTo(box.bottom - 1, 0);
  },
};

/** A tall form scrolls the same way. */
export const TallForm = {
  render: () =>
    dialog(
      'form-dialog',
      html`<form style="display: flex; flex-direction: column; gap: var(--g-spacing-md)">
        ${Array.from(
          { length: 12 },
          (_, index) => html`<grantcodes-form-field>
            <label>Field ${index + 1}</label>
            <input type="text" />
          </grantcodes-form-field>`,
        )}
      </form>`,
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const native = canvasElement.querySelector<GrantCodesDialog>('grantcodes-dialog')!.dialog!;
    await waitFor(() => expect(native.open).toBe(true));
    await expect(native.scrollHeight).toBeGreaterThan(native.clientHeight);
    await expect(native.scrollWidth).toBe(native.clientWidth);
  },
};

/** Measures a fixed-position probe: the viewport as dialogs see it, and a length token in pixels. */
const measure = (root: HTMLElement, gap: string) => {
  const probe = document.createElement('div');
  probe.style.cssText = `position: fixed; inset-inline: 0; padding-inline-start: ${gap}`;
  root.append(probe);
  const viewport = probe.getBoundingClientRect();
  const pixels = Number.parseFloat(getComputedStyle(probe).paddingInlineStart);
  probe.remove();
  return { viewport, gap: pixels };
};

/** On a phone the dialog keeps a gap to both edges of the screen. */
export const Phone = {
  globals: { viewport: { value: 'mobile1' } },
  render: () => dialog('phone-dialog', html`<p>This is the content of the dialog.</p>`),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const native = canvasElement.querySelector<GrantCodesDialog>('grantcodes-dialog')!.dialog!;
    await waitFor(() => expect(native.open).toBe(true));
    const { viewport, gap } = measure(canvasElement, 'var(--g-spacing-md)');
    const box = native.getBoundingClientRect();
    await expect(gap).toBeGreaterThan(0);
    await expect(box.left).toBeGreaterThanOrEqual(viewport.left + gap - 0.5);
    await expect(box.right).toBeLessThanOrEqual(viewport.right - gap + 0.5);
  },
};

/** `fullscreen` fills the viewport edge to edge, for media viewers. */
export const Fullscreen = {
  globals: { viewport: { value: 'mobile1' } },
  render: () => html`
    <grantcodes-dialog open fullscreen>
      <dialog aria-label="Photo" closedby="any">
        <img src="https://picsum.photos/seed/grantcodes-dialog/1600/900" alt="A mountain lake" style="inline-size: 100%; block-size: 100%; object-fit: contain" />
      </dialog>
    </grantcodes-dialog>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const native = canvasElement.querySelector<GrantCodesDialog>('grantcodes-dialog')!.dialog!;
    await waitFor(() => expect(native.open).toBe(true));
    await expect(native.getBoundingClientRect().height).toBe(window.innerHeight);
    await expect(native.getBoundingClientRect().width).toBe(measure(canvasElement, '0px').viewport.width);
  },
};
