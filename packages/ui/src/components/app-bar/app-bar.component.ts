import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { controlOf } from '../../lib/anchored-popover.js';
import { generateId } from '../../lib/generate-id.js';

// Matches the 768px container query in app-bar.css.
const DESKTOP = 768;

/**
 * The top bar of a page. You write a `slot="logo"` link, a `slot="nav"` list or `<nav>` of
 * links, `slot="actions"` and, for narrow screens, a `slot="toggle"` button (usually a
 * grantcodes-menu-toggle). The bar stays on one row: a long logo shrinks so its content can
 * truncate, and a nav in the row scrolls sideways. Below 768px the toggle opens the nav as a panel
 * under the bar; without JS the nav stays visible, on its own row below 480px. Write the toggle
 * before the nav, so Tab goes from it into the open menu; the bar places it at the end either way.
 *
 * @displayName App bar
 * @status beta
 * @slot logo - The site name or logo link.
 * @slot nav - Navigation links: a `<ul>` or a `<nav>` holding one.
 * @slot actions - Buttons at the end of the bar.
 * @slot toggle - The button that opens the nav on narrow screens.
 * @event {CustomEvent<{ open: boolean }>} menu-toggle - When the narrow-screen nav opens or closes; `detail.open` is the new state.
 * @cssprop [--g-app-bar-padding-block=var(--g-spacing-md)] - Top and bottom padding; set it instead of `padding` so the top inset is still added.
 * @cssprop [--g-app-bar-padding-inline=var(--g-spacing-md)] - Least side padding; set it instead of `padding` so the side insets still apply.
 * @cssprop [--g-app-bar-max-inline-size=1200px] - Width the content is centred in; `100%` for a full-width bar.
 * @cssprop [--g-safe-area-inset-top=env(safe-area-inset-top)] - Added to the top padding, so a bar at the top of a `viewport-fit=cover` page clears the notch. Set `0px` on a bar that is not at the top edge.
 * @cssprop [--g-safe-area-inset-left=env(safe-area-inset-left)] - Minimum left padding.
 * @cssprop [--g-safe-area-inset-right=env(safe-area-inset-right)] - Minimum right padding.
 */
export class GrantCodesAppBar extends Elena(HTMLElement) {
  static tagName = 'grantcodes-app-bar';
  static props: (string | ElenaPropObject)[] = ['color', 'sticky', 'transparent'];

  /**
   * `primary` fills the bar with the theme's primary colour and knockout content.
   * @property
   */
  color: 'default' | 'primary' = 'default';

  /**
   * Sticks to the top of the page while it scrolls.
   * @property
   */
  sticky = false;

  /**
   * Drops the background and border.
   * @property
   */
  transparent = false;

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  /** @internal */
  _resize?: ResizeObserver;

  get toggle(): HTMLElement | null {
    return this.querySelector(':scope > [slot="toggle"]');
  }

  get nav(): HTMLElement | null {
    return this.querySelector(':scope > [slot="nav"]');
  }

  /** Whether the narrow-screen nav is open. */
  get menuOpen() {
    return Boolean(this._internals?.states.has('menu-open'));
  }

  connectedCallback() {
    super.connectedCallback();
    if (this._internals) this._internals.role = 'banner';
    const { toggle, nav } = this;
    if (toggle && nav) {
      nav.id ||= generateId('app-bar-nav');
      this._sync(toggle, nav.id, false);
    }
    this.addEventListener('click', this._onClick);
    document.addEventListener('keydown', this._onKeydown);
    this._resize ??= new ResizeObserver(([entry]) => {
      if (entry.contentRect.width >= DESKTOP) this.setMenuOpen(false);
    });
    this._resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
    document.removeEventListener('keydown', this._onKeydown);
    this._resize?.disconnect();
  }

  /** Opens or closes the narrow-screen nav. */
  setMenuOpen(open: boolean) {
    if (open === this.menuOpen || !this._internals) return;
    if (open) this._internals.states.add('menu-open');
    else this._internals.states.delete('menu-open');
    const { toggle, nav } = this;
    if (toggle && nav) this._sync(toggle, nav.id, open);
    this.dispatchEvent(new CustomEvent('menu-toggle', { detail: { open }, bubbles: true, composed: true }));
  }

  /** @internal */
  _sync(toggle: HTMLElement, navId: string, open: boolean) {
    if ('expanded' in toggle) Object.assign(toggle, { expanded: open, controls: navId });
    else {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-controls', navId);
    }
  }

  /** @internal */
  _onClick = (event: Event) => {
    // A click on the toggle, or on the backdrop (the host's own pseudo-element) while open.
    if (this.toggle?.contains(event.target as Node)) this.setMenuOpen(!this.menuOpen);
    else if (event.target === this && this.menuOpen) this.setMenuOpen(false);
  };

  /** @internal */
  _onKeydown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !this.menuOpen) return;
    // Focus in the nav would be lost when it hides, so it goes back to the toggle.
    const inNav = this.nav?.contains(document.activeElement);
    this.setMenuOpen(false);
    if (inNav && this.toggle) controlOf(this.toggle).focus();
  };
}
