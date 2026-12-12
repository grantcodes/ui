import { Elena, type ElenaPropObject, html, nothing, unsafeHTML } from '@elenajs/core';

type Markup = ReturnType<typeof html>;

/**
 * Renders a native `<button>`, or an `<a>` when `href` is set. Content is the text child (or
 * `text`) plus an optional `icon` SVG string; an icon with no text makes a square icon button
 * that needs `label`.
 *
 * @displayName Button
 * @status beta
 *
 * @event click - Fired by the inner button or link.
 * @event focus - Forwarded from the inner button or link.
 * @event blur - Forwarded from the inner button or link.
 */
export class GrantCodesButton extends Elena(HTMLElement) {
  static tagName = 'grantcodes-button';
  static events = ['click', 'focus', 'blur'];
  static props: (string | ElenaPropObject)[] = [
    'variant',
    'color',
    'size',
    'block',
    'round',
    'disabled',
    'label',
    'href',
    'target',
    'rel',
    'download',
    'type',
    'name',
    'value',
    'form',
    'commandfor',
    'command',
    'popovertarget',
    'popovertargetaction',
    'controls',
    'expanded',
    'haspopup',
    'pressed',
    'current',
    'describedby',
    { name: 'icon', reflect: false },
  ];

  /**
   * Fill style.
   * @property
   */
  variant: 'solid' | 'outline' | 'ghost' = 'solid';

  /**
   * Colour. `inherit` follows the surrounding text colour, for coloured surfaces.
   * @property
   */
  color: 'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit' = 'primary';

  /**
   * Size.
   * @property
   */
  size: 'sm' | 'md' | 'lg' = 'md';

  /**
   * Fills the inline size of its container.
   * @property
   */
  block = false;

  /**
   * Fully rounded ends; an icon-only button becomes a circle.
   * @property
   */
  round = false;

  /**
   * Disables the button. A disabled link loses its `href` and reports `aria-disabled`.
   * @property
   */
  disabled = false;

  /**
   * Accessible name, rendered as `aria-label`. Required for icon-only buttons.
   * @property
   */
  label = '';

  /**
   * Renders a link to this URL instead of a button.
   * @property
   */
  href = '';

  /**
   * Link target. Link mode only.
   * @property
   */
  target = '';

  /**
   * Link relationship. Defaults to `noopener noreferrer` when `target="_blank"`. Link mode only.
   * @property
   */
  rel = '';

  /**
   * Downloads the linked URL instead of navigating. Link mode only.
   * @property
   */
  download = false;

  /**
   * Button type.
   * @property
   */
  type: 'button' | 'submit' | 'reset' = 'button';

  /**
   * Name submitted with the form when this button submits it.
   * @property
   */
  name = '';

  /**
   * Value submitted with the form when this button submits it.
   * @property
   */
  value = '';

  /**
   * `id` of the form this button belongs to, when it is outside that form.
   * @property
   */
  form = '';

  /**
   * `id` of the element a `command` targets (invoker commands, e.g. a dialog).
   * @property
   */
  commandfor = '';

  /**
   * Invoker command, e.g. `show-modal`, `close`, `toggle-popover`.
   * @property
   */
  command = '';

  /**
   * `id` of the popover this button toggles.
   * @property
   */
  popovertarget = '';

  /**
   * Popover action: `toggle`, `show` or `hide`.
   * @property
   */
  popovertargetaction = '';

  /**
   * `id` of the element this button controls, rendered as `aria-controls`.
   * @property
   */
  controls = '';

  /**
   * Rendered as `aria-expanded` (`true` or `false`).
   * @property
   */
  expanded: '' | 'true' | 'false' = '';

  /**
   * Rendered as `aria-haspopup`.
   * @property
   */
  haspopup = '';

  /**
   * Rendered as `aria-pressed` for toggle buttons.
   * @property
   */
  pressed: '' | 'true' | 'false' | 'mixed' = '';

  /**
   * Rendered as `aria-current`, e.g. `page` for the current navigation link.
   * @property
   */
  current = '';

  /**
   * `id`s of elements that describe the button, rendered as `aria-describedby`.
   * @property
   */
  describedby = '';

  /**
   * SVG markup shown before the text. Pass trusted markup only: it is not escaped.
   * @property
   */
  icon = '';

  // Own methods so Elena skips installing its forwarders: it assigns them onto the prototype, and
  // where something up the chain defines `focus` as an accessor (test instrumentation does), the
  // assignment patches every element's focus instead.
  focus(options?: FocusOptions) {
    this.element?.focus(options);
  }

  blur() {
    this.element?.blur();
  }

  click() {
    this.element?.click();
  }

  /** @internal */
  _attr(name: string, value: string) {
    return value ? html`${name}="${value}"` : nothing;
  }

  /** @internal */
  _classes() {
    return `button focus-ring${this.icon && !this.text ? ' square' : ''}`;
  }

  /** @internal */
  renderButton(content: Markup) {
    return html`
      <button
        class="${this._classes()}"
        type="${this.type}"
        ${this.disabled ? 'disabled' : nothing}
        ${this._attr('name', this.name)}
        ${this._attr('value', this.value)}
        ${this._attr('form', this.form)}
        ${this._attr('commandfor', this.commandfor)}
        ${this._attr('command', this.command)}
        ${this._attr('popovertarget', this.popovertarget)}
        ${this._attr('popovertargetaction', this.popovertargetaction)}
        ${this._attr('aria-label', this.label)}
        ${this._attr('aria-controls', this.controls)}
        ${this._attr('aria-expanded', this.expanded)}
        ${this._attr('aria-haspopup', this.haspopup)}
        ${this._attr('aria-pressed', this.pressed)}
        ${this._attr('aria-current', this.current)}
        ${this._attr('aria-describedby', this.describedby)}
      >${content}</button>
    `;
  }

  /** @internal */
  renderLink(content: Markup) {
    const rel = this.rel || (this.target === '_blank' ? 'noopener noreferrer' : '');
    // A link cannot be disabled natively: drop href and expose the disabled state instead.
    return html`
      <a
        class="${this._classes()}"
        ${this.disabled ? html`role="link" aria-disabled="true"` : this._attr('href', this.href)}
        ${this._attr('target', this.target)}
        ${this._attr('rel', rel)}
        ${this.download ? 'download' : nothing}
        ${this._attr('aria-label', this.label)}
        ${this._attr('aria-current', this.current)}
        ${this._attr('aria-describedby', this.describedby)}
      >${content}</a>
    `;
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const icon = this.icon
      ? unsafeHTML(`<span class="icon" aria-hidden="true">${this.icon}</span>`)
      : nothing;
    const text = this.text ? html`<span class="text">${this.text}</span>` : nothing;
    const content = html`${icon}${text}`;
    return this.href ? this.renderLink(content) : this.renderButton(content);
  }
}
