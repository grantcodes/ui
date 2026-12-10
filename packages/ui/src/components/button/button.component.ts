import { html, LitElement, nothing } from 'lit';
import focusRingStyles from '../../lib/styles/focus-ring.css' with { type: 'css' };
import buttonStyles from './button.css' with { type: 'css' };

// Input types where Enter submits the form (HTML "fields that block implicit submission").
const IMPLICIT_SUBMISSION_TYPES = new Set([
  'text',
  'search',
  'url',
  'tel',
  'email',
  'password',
  'date',
  'month',
  'week',
  'time',
  'datetime-local',
  'number',
]);

const isNativeSubmitter = (element: Element) =>
  (element.localName === 'button' || element.localName === 'input') &&
  (element as HTMLButtonElement | HTMLInputElement).type === 'submit';

/**
 * Host `aria-expanded`, `aria-pressed`, `aria-haspopup` and `aria-current` are forwarded to the native control; IDREFs such as `aria-controls` cannot cross the shadow boundary.
 *
 * @slot - Button label, or a direct grantcodes-icon for icon-only layout.
 * @slot start - Non-interactive content before the label.
 * @slot end - Non-interactive content after the label.
 */
export class GrantCodesButton extends LitElement {
  declare _ariaCurrent: string | null;
  declare _ariaExpanded: string | null;
  declare _ariaHasPopup: string | null;
  declare _ariaPressed: string | null;
  declare _fieldsetDisabled: boolean;
  declare block: boolean;
  declare color: 'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit';
  declare disabled: boolean;
  declare href: string;
  declare internals: ElementInternals | null;
  declare name: string;
  declare rel: string;
  declare round: boolean;
  declare size: 'sm' | 'md' | 'lg';
  declare target: string;
  declare type: string;
  declare value: string;
  declare variant: 'solid' | 'outline' | 'ghost';

  // host.focus() reaches the native control, so consumers never reach into the shadow root.
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static styles = [focusRingStyles, buttonStyles];

  static formAssociated = true;

  static properties = {
    href: { type: String },
    target: { type: String },
    rel: { type: String },
    type: { type: String },
    name: { type: String },
    value: { type: String },
    color: { type: String, reflect: true },
    size: { type: String, reflect: true },
    variant: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    block: { type: Boolean, reflect: true },
    round: { type: Boolean, reflect: true },
    form: { type: String, reflect: true },
    // The host has no role, so ARIA state written on it only reaches assistive tech on the native control.
    _ariaExpanded: { type: String, attribute: 'aria-expanded' },
    _ariaPressed: { type: String, attribute: 'aria-pressed' },
    _ariaHasPopup: { type: String, attribute: 'aria-haspopup' },
    _ariaCurrent: { type: String, attribute: 'aria-current' },
  };

  constructor() {
    super();

    this.href = '';
    /** Link mode only. */
    this.target = '';
    /** Link mode only; defaults to `noopener noreferrer` when `target="_blank"`. */
    this.rel = '';
    this.type = 'button';
    this.name = '';
    this.value = '';
    /** @type {'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit'} */
    this.color = 'primary';
    /** @type {'sm' | 'md' | 'lg'} */
    this.size = 'md';
    /** @type {'solid' | 'outline' | 'ghost'} */
    this.variant = 'solid';
    /** Fills the inline size of its container. */
    this.block = false;
    /** Fully rounded ends; an icon-only button is a circle. */
    this.round = false;
    // Do NOT set form="" — an empty form attribute overrides ancestor form association
    this._fieldsetDisabled = false;

    // Attach ElementInternals for form participation.
    // try/catch because happy-dom (DOM-shim test env) may not support attachInternals()
    try {
      this.internals = this.attachInternals();
    } catch {
      this.internals = null;
    }
    this.disabled = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._handleFormClick);
    // On the document, so a framework's root listener (React) has already had its chance to preventDefault().
    document.addEventListener('keydown', this._handleImplicitSubmission);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._handleFormClick);
    document.removeEventListener('keydown', this._handleImplicitSubmission);
  }

  _handleFormClick(_e: Event) {
    // href mode renders a link — do not intercept form actions
    if (this.href) return;
    // Only handle form actions when we have internals and are inside a form
    if (!this.internals?.form || this.disabled) return;

    const t = this.type.toLowerCase();
    if (t === 'submit') {
      this._submit(this.internals);
    } else if (t === 'reset') {
      this.internals.form.reset();
    }
    // type === "button" or any other value: no form action (default no-op)
  }

  _submit(internals: ElementInternals) {
    // Like a native submitter, name/value joins only the submission this button starts;
    // requestSubmit() builds the form data synchronously.
    internals.setFormValue(this.name ? this.value : null);
    try {
      internals.form?.requestSubmit();
    } finally {
      internals.setFormValue(null);
    }
  }

  // Browsers only use a native submit button as a form's default button, so Enter in a field acts for this one.
  _handleImplicitSubmission = (e: KeyboardEvent) => {
    const internals = this.internals;
    if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing || !internals?.form) return;
    const form = internals.form;
    const field = e.composedPath()[0] as HTMLInputElement;
    if (field.localName !== 'input' || field.form !== form) return;
    if (!IMPLICIT_SUBMISSION_TYPES.has(field.type)) return;

    const elements = Array.from(form.elements);
    if (elements.some(isNativeSubmitter) || form.querySelector('input[type="image" i]')) return;
    const defaultButton = elements.find(
      (element) =>
        element instanceof GrantCodesButton &&
        !element.href &&
        element.type.toLowerCase() === 'submit',
    );
    if (defaultButton !== this) return;

    // Also stops the browser's own submission of a single-field form, which would lack the submitter.
    e.preventDefault();
    if (!this.disabled && !this._fieldsetDisabled) this._submit(internals);
  };

  formDisabledCallback(disabled: boolean) {
    this._fieldsetDisabled = disabled;
    // Browsers call this while Lit reflects the host's own `disabled` attribute, after render and
    // inside the update, where requestUpdate() is ignored; a re-enabled button would stay disabled.
    void this.updateComplete.then(() => this.requestUpdate());
  }

  render() {
    const disabled = this.disabled || this._fieldsetDisabled;
    // Bindings only commit on change, so state the dropdown/popover set on the control directly survives re-renders.
    const ariaExpanded = this._ariaExpanded ?? nothing;
    const ariaPressed = this._ariaPressed ?? nothing;
    const ariaHasPopup = this._ariaHasPopup ?? nothing;
    const ariaCurrent = this._ariaCurrent ?? nothing;
    const content = html`
      <slot name="start"></slot>
      <span><slot></slot></span>
      <slot name="end"></slot>
    `;

    if (this.href) {
      const rel = this.rel || (this.target === '_blank' ? 'noopener noreferrer' : '');
      // A link cannot be disabled natively: drop href and expose the disabled state instead.
      return html`
        <a
          class="button focus-ring"
          href=${disabled ? nothing : this.href}
          target=${this.target || nothing}
          rel=${rel || nothing}
          role=${disabled ? 'link' : nothing}
          aria-disabled=${disabled ? 'true' : nothing}
          aria-expanded=${ariaExpanded}
          aria-pressed=${ariaPressed}
          aria-haspopup=${ariaHasPopup}
          aria-current=${ariaCurrent}
          ?disabled=${disabled}
        >
          ${content}
        </a>
      `;
    }

    return html`
      <button
        class="button focus-ring"
        type="button"
        aria-expanded=${ariaExpanded}
        aria-pressed=${ariaPressed}
        aria-haspopup=${ariaHasPopup}
        aria-current=${ariaCurrent}
        ?disabled=${disabled}
      >
        ${content}
      </button>
    `;
  }
}
