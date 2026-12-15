import { Elena } from '../../lib/elena.js';
import { generateId } from '../../lib/generate-id.js';

const CONTROL = 'input, select, textarea';

/**
 * Lays out a label, a native control, optional help and an optional error, and links them for
 * assistive tech. The consumer writes all the markup; the component only sets `id`, `for`,
 * `aria-describedby` and `aria-invalid`, and keeps them in sync as children change.
 *
 * ```html
 * <grantcodes-form-field>
 *   <label>Email</label>
 *   <input type="email" name="email" required />
 *   <p slot="help">We only use this for receipts.</p>
 *   <p slot="error">Enter a valid email address.</p>
 * </grantcodes-form-field>
 * ```
 *
 * A checkbox or radio written before its label lays out in a row. For a group, put a
 * `<fieldset>` with a `<legend>` inside the field, nest one field per option, and give the outer
 * field the group's help and error; they describe the fieldset.
 *
 * @displayName Form field
 * @status beta
 * @slot - The label (or legend in a fieldset) and the control.
 * @slot help - Help text, linked with `aria-describedby`.
 * @slot error - Error message. While present, the control is `aria-invalid` and described by it.
 */
export class GrantCodesFormField extends Elena(HTMLElement) {
  static tagName = 'grantcodes-form-field';

  /** @internal */
  _observer?: MutationObserver;

  connectedCallback() {
    super.connectedCallback();
    this._sync();
    this._observer ??= new MutationObserver(() => this._sync());
    this._observer.observe(this, { childList: true, subtree: true, characterData: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
  }

  /** @internal Elements of this field, excluding those of nested fields. */
  _own<T extends Element>(selector: string): T | null {
    for (const element of this.querySelectorAll<T>(selector)) {
      if (element.closest('grantcodes-form-field') === this) return element;
    }
    return null;
  }

  /** @internal */
  _sync() {
    const fieldset = this.querySelector<HTMLFieldSetElement>(':scope > fieldset');
    const control = fieldset ?? this._own<HTMLElement>(CONTROL);
    if (!control) return;

    control.id ||= generateId('form-field');
    if (!fieldset) {
      const label = this._own<HTMLLabelElement>('label');
      if (label && !label.htmlFor && !label.contains(control)) label.htmlFor = control.id;
    }

    const base = control.id;
    const help = this.querySelector<HTMLElement>(':scope > [slot="help"]');
    const error = this.querySelector<HTMLElement>(':scope > [slot="error"]');
    const invalid = Boolean(error?.textContent?.trim()) && !error?.hidden;
    if (help) help.id ||= `${base}-help`;
    if (error) error.id ||= `${base}-error`;

    this._setAttribute(
      control,
      'aria-describedby',
      this._describedBy(control, help?.id, invalid ? error?.id : undefined, error?.id),
    );
    if (!fieldset) this._setAttribute(control, 'aria-invalid', invalid ? 'true' : '');
  }

  /** @internal Keeps ids the consumer added, with the shown error first and help last. */
  _describedBy(control: Element, helpId?: string, shownErrorId?: string, errorId?: string) {
    const kept = (control.getAttribute('aria-describedby') ?? '')
      .split(/\s+/)
      .filter((id) => id && id !== helpId && id !== errorId);
    return [shownErrorId, ...kept, helpId].filter(Boolean).join(' ');
  }

  /** @internal Writes only on change, so the mutation observer does not loop. */
  _setAttribute(element: Element, name: string, value: string) {
    if (!value) {
      if (element.hasAttribute(name)) element.removeAttribute(name);
    } else if (element.getAttribute(name) !== value) {
      element.setAttribute(name, value);
    }
  }
}
