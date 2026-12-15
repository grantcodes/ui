import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { generateId } from '../../lib/generate-id.js';

/**
 * Styles and controls a native `<dialog>` you write inside it. Open it with an invoker button
 * (`commandfor`/`command="show-modal"`) or the `open` property; close it with
 * `command="close"`, Escape, or (with `closedby="any"` on the dialog) a click outside.
 *
 * ```html
 * <grantcodes-button><button type="button" commandfor="settings" command="show-modal">Settings</button></grantcodes-button>
 * <grantcodes-dialog>
 *   <dialog id="settings" closedby="any">
 *     <header slot="header">
 *       <h2>Settings</h2>
 *       <grantcodes-button variant="ghost" color="neutral"><button type="button" commandfor="settings" command="close"><grantcodes-icon role="img" aria-label="Close"><svg …></svg></grantcodes-icon></button></grantcodes-button>
 *     </header>
 *     <p>Content</p>
 *     <footer slot="footer">…</footer>
 *   </dialog>
 * </grantcodes-dialog>
 * ```
 *
 * The header names the dialog unless it already has `aria-label` or `aria-labelledby`. The
 * header and footer stay in view while the content scrolls.
 *
 * @displayName Dialog
 * @status beta
 * @slot - One `<dialog>`, holding the header, content and footer.
 * @slot header - (inside the dialog) Title and close button; names the dialog.
 * @slot footer - (inside the dialog) Actions.
 * @event {CustomEvent<{ open: boolean }>} toggle - When the dialog opens or closes by any route; `detail.open` is the new state.
 * @cssprop [--g-dialog-inline-size=1200px] - Largest inline size of the dialog.
 */
export class GrantCodesDialog extends Elena(HTMLElement) {
  static tagName = 'grantcodes-dialog';
  static props: (string | ElenaPropObject)[] = ['open', 'fullscreen'];

  /**
   * Opens the dialog modally; follows the dialog however it is opened or closed.
   * @property
   */
  open = false;

  /**
   * Fills the viewport edge to edge, for media viewers.
   * @property
   */
  fullscreen = false;

  /** @internal */
  _observer?: MutationObserver;

  /** @internal The dialog's state at the last announcement. */
  _shown = false;

  /** The native dialog this component controls. */
  get dialog(): HTMLDialogElement | null {
    return this.querySelector(':scope > dialog');
  }

  connectedCallback() {
    super.connectedCallback();
    const dialog = this.dialog;
    if (!dialog) return;
    this._name(dialog);
    this._shown = dialog.open;
    this._observer ??= new MutationObserver(() => this._follow());
    this._observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
  }

  updated() {
    super.updated();
    const dialog = this.dialog;
    if (!dialog) return;
    if (this.open && !dialog.open) dialog.showModal();
    else if (!this.open && dialog.open) dialog.close();
  }

  /** @internal Mirrors the dialog's state, however it changed, and announces it. */
  _follow() {
    const open = this.dialog?.open ?? false;
    if (open === this._shown) return;
    this._shown = open;
    this.open = open;
    this.dispatchEvent(new CustomEvent('toggle', { detail: { open }, bubbles: true, composed: true }));
  }

  /** @internal */
  _name(dialog: HTMLDialogElement) {
    if (dialog.hasAttribute('aria-label') || dialog.hasAttribute('aria-labelledby')) return;
    const header = dialog.querySelector<HTMLElement>(':scope > [slot="header"]');
    if (!header) return;
    const heading = header.querySelector<HTMLElement>('h1, h2, h3, h4, h5, h6') ?? header;
    heading.id ||= generateId('dialog-title');
    dialog.setAttribute('aria-labelledby', heading.id);
  }
}
