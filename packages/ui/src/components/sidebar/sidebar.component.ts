import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

type DrawerToggleDetail = { open: boolean };

/**
 * A side panel that sits beside the page on wide screens and becomes a modal drawer below
 * `--g-sidebar-breakpoint` (900px). You write a `<dialog>` holding `slot="header"`,
 * `slot="content"` and `slot="footer"` regions; the component shows it in flow when wide and
 * modally when open on narrow screens, where Escape, the backdrop and focus trapping are native.
 * A grantcodes-sidebar-toggle opens it.
 *
 * ```html
 * <grantcodes-sidebar id="channels" aria-label="Channels">
 *   <dialog>
 *     <header slot="header">…</header>
 *     <nav slot="content">…</nav>
 *   </dialog>
 * </grantcodes-sidebar>
 * <grantcodes-sidebar-toggle for="channels"></grantcodes-sidebar-toggle>
 * ```
 *
 * @displayName Sidebar
 * @status beta
 * @slot - One `<dialog>` holding the regions.
 * @slot header - (inside the dialog) Pinned to the top.
 * @slot content - (inside the dialog) Scrolls.
 * @slot footer - (inside the dialog) Pinned to the bottom.
 * @event drawer-toggle - Before the drawer opens or closes; cancelable. `detail.open` is the requested state.
 * @event sidebar-presentation-change - When it switches between the wide and drawer layouts.
 * @cssprop [--g-sidebar-width=17.5rem] - Width of the panel.
 * @cssprop [--g-sidebar-breakpoint=900px] - Viewport width below which it becomes a drawer.
 */
export class GrantCodesSidebar extends Elena(HTMLElement) {
  static tagName = 'grantcodes-sidebar';
  static props: (string | ElenaPropObject)[] = ['open', 'controlled'];

  /**
   * Whether the drawer is open on narrow screens.
   * @property
   */
  open = false;

  /**
   * Leaves `open` to you: `drawer-toggle` requests a change instead of making it.
   * @property
   */
  controlled = false;

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  /** @internal */
  _media?: MediaQueryList;

  /** @internal */
  _observer?: MutationObserver;

  /** @internal */
  _returnFocus: HTMLElement | null = null;

  get dialog(): HTMLDialogElement | null {
    return this.querySelector(':scope > dialog');
  }

  /** Whether it is showing as a drawer. */
  get compact() {
    return Boolean(this._media?.matches);
  }

  connectedCallback() {
    // Before Elena's first update, which syncs the dialog.
    const breakpoint = window.getComputedStyle(this).getPropertyValue('--g-sidebar-breakpoint').trim() || '900px';
    this._media = window.matchMedia(`(width < ${breakpoint})`);
    this._media.addEventListener('change', this._onMedia);
    const dialog = this.dialog;
    if (dialog) {
      for (const name of ['aria-label', 'aria-labelledby', 'aria-describedby']) {
        const value = this.getAttribute(name);
        if (value && !dialog.hasAttribute(name)) dialog.setAttribute(name, value);
      }
      dialog.addEventListener('cancel', this._onCancel);
      dialog.addEventListener('click', this._onBackdrop);
      this._observer ??= new MutationObserver(this._onDialogChange);
      this._observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    }
    super.connectedCallback();
    this._present();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._media?.removeEventListener('change', this._onMedia);
    this._observer?.disconnect();
    this.dialog?.removeEventListener('cancel', this._onCancel);
    this.dialog?.removeEventListener('click', this._onBackdrop);
  }

  updated() {
    super.updated();
    this._sync();
  }

  /**
   * Asks to open or close the drawer. Fires a cancelable `drawer-toggle`; unless it is cancelled
   * or `controlled` is set, `open` follows. `trigger` gets focus back when the drawer closes.
   */
  requestOpen(open: boolean, trigger?: HTMLElement) {
    if (open && trigger) this._returnFocus = trigger;
    const event = new CustomEvent<DrawerToggleDetail>('drawer-toggle', {
      detail: { open },
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    if (!this.dispatchEvent(event)) {
      if (open) this._returnFocus = null;
      return;
    }
    if (!this.controlled) this.open = open;
  }

  /** @internal Shows the dialog in flow when wide, modally when open as a drawer. */
  _sync() {
    const dialog = this.dialog;
    if (!dialog) return;
    if (!this.compact) {
      if (dialog.matches(':modal')) dialog.close();
      if (!dialog.open) {
        // show() focuses the first control inside; the in-flow panel leaves focus where it was.
        const active = document.activeElement;
        dialog.show();
        if (active instanceof HTMLElement && active !== document.body) active.focus({ preventScroll: true });
        else if (document.activeElement instanceof HTMLElement && dialog.contains(document.activeElement))
          document.activeElement.blur();
      }
      return;
    }
    if (this.open && !dialog.matches(':modal')) {
      if (dialog.open) dialog.close();
      dialog.showModal();
    } else if (!this.open && dialog.open) {
      dialog.close();
      const target = this._returnFocus;
      this._returnFocus = null;
      if (target?.isConnected && !target.matches(':disabled, [hidden], [inert]')) target.focus({ preventScroll: true });
    }
  }

  /** @internal */
  _present() {
    if (!this._internals) return;
    if (this.compact) this._internals.states.add('compact');
    else this._internals.states.delete('compact');
  }

  /** @internal */
  _onMedia = () => {
    this._present();
    this._sync();
    this.dispatchEvent(new Event('sidebar-presentation-change'));
  };

  /** @internal Escape in the drawer asks to close, so a controlled sidebar can decide. */
  _onCancel = (event: Event) => {
    event.preventDefault();
    this.requestOpen(false);
  };

  /** @internal A click on the backdrop lands on the dialog itself. */
  _onBackdrop = (event: MouseEvent) => {
    const dialog = this.dialog;
    if (!dialog || !this.compact || event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) this.requestOpen(false);
  };

  /** @internal The dialog opened or closed by other means (invoker commands, the native API). */
  _onDialogChange = () => {
    if (!this.compact) return;
    const shown = Boolean(this.dialog?.open);
    if (shown !== this.open) this.requestOpen(shown);
  };
}
