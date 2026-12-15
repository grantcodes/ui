import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { generateId } from '../../lib/generate-id.js';
import { controlOf } from '../../lib/anchored-popover.js';

/**
 * A short hint shown on hover and focus. You write the trigger and a `slot="tooltip"` element
 * with the text; CSS shows it, and the component links it to the trigger as its description
 * (or, with `kind="label"`, its name, for icon-only buttons). Escape hides it until the pointer
 * or focus leaves.
 *
 * ```html
 * <grantcodes-tooltip>
 *   <grantcodes-button><button type="button"><grantcodes-icon role="img" aria-label="Share"><svg …></svg></grantcodes-icon></button></grantcodes-button>
 *   <span slot="tooltip">Copies a link to this post</span>
 * </grantcodes-tooltip>
 * ```
 *
 * @displayName Tooltip
 * @status beta
 * @slot - The trigger: one focusable element.
 * @slot tooltip - The tooltip text.
 */
export class GrantCodesTooltip extends Elena(HTMLElement) {
  static tagName = 'grantcodes-tooltip';
  static props: (string | ElenaPropObject)[] = ['kind'];

  /**
   * Whether the text describes the trigger or names it.
   * @property
   */
  kind: 'description' | 'label' = 'description';

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  get trigger(): HTMLElement | null {
    return this.querySelector(':scope > :not([slot])');
  }

  get tip(): HTMLElement | null {
    return this.querySelector(':scope > [slot="tooltip"]');
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('keydown', this._onKeydown);
    this.addEventListener('pointerleave', this._restore);
    this.addEventListener('focusout', this._restore);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this._onKeydown);
    this.removeEventListener('pointerleave', this._restore);
    this.removeEventListener('focusout', this._restore);
  }

  updated() {
    super.updated();
    const { trigger, tip } = this;
    if (!trigger || !tip) return;
    tip.setAttribute('role', 'tooltip');
    tip.id ||= generateId('tooltip');
    const control = controlOf(trigger);
    if (this.kind !== 'label') return control.setAttribute('aria-describedby', tip.id);

    // A lone icon takes the name, so grantcodes-button keeps the button square.
    const icon = control.textContent?.trim()
      ? null
      : control.querySelector(':scope > :is(grantcodes-icon, svg):only-child');
    icon?.setAttribute('role', 'img');
    icon?.removeAttribute('aria-hidden');
    (icon ?? control).setAttribute('aria-labelledby', tip.id);
  }

  /** @internal */
  _onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') this._internals?.states.add('dismissed');
  };

  /** @internal */
  _restore = () => {
    this._internals?.states.delete('dismissed');
  };
}
