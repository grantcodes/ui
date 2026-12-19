import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { generateId } from '../../lib/generate-id.js';

/**
 * Turns a row of buttons and the panels after it into tabs. Write one `<button>` per panel in a
 * `slot="tabs"` element, then the panels in the same order.
 *
 * ```html
 * <grantcodes-tabs label="Plans">
 *   <div slot="tabs">
 *     <button type="button">Monthly</button>
 *     <button type="button">Yearly</button>
 *   </div>
 *   <section>Monthly prices</section>
 *   <section>Yearly prices</section>
 * </grantcodes-tabs>
 * ```
 *
 * The component sets the tab roles, ids and ARIA links. Arrow keys, Home and End move focus
 * between tabs; Enter, Space or a click selects one. Without JS the panels show stacked.
 *
 * For routed views, where each tab is its own page, make the `slot="tabs"` element a `<nav>` of
 * links and mark the current one with `aria-current="page"`. The component then adds no roles and
 * no keyboard handling: it is a styled nav, the links keep the normal Tab order, and the other
 * children are the page content.
 *
 * ```html
 * <grantcodes-tabs>
 *   <nav slot="tabs" aria-label="Account settings">
 *     <a href="/account" aria-current="page">Profile</a>
 *     <a href="/account/security">Security</a>
 *   </nav>
 *   <section>Profile settings</section>
 * </grantcodes-tabs>
 * ```
 *
 * @displayName Tabs
 * @status beta
 * @slot - The panels, one per tab button, in order; or the page content after a `<nav>`.
 * @slot tabs - An element holding one `<button>` per panel, or a `<nav>` of links.
 * @event change - When a tab is selected by the user; `detail.selected` is its index.
 */
export class GrantCodesTabs extends Elena(HTMLElement) {
  static tagName = 'grantcodes-tabs';
  static props: (string | ElenaPropObject)[] = [
    'label',
    'variant',
    { name: 'selected', reflect: false },
  ];

  /**
   * Names the tab list. A `<nav>` is named by its own `aria-label`.
   * @property
   */
  label = '';

  /**
   * `underline` marks the selected tab with a line; `segmented` raises it in a padded track.
   * @property
   */
  variant: 'underline' | 'segmented' = 'underline';

  /**
   * Index of the selected tab.
   * @property
   */
  selected = 0;

  /** @internal */
  _observer?: MutationObserver;

  /** The tab buttons, in order; empty when the tabs are a `<nav>` of links. */
  get tabs(): HTMLElement[] {
    const row = this.querySelector(':scope > [slot="tabs"]');
    return row && row.localName !== 'nav'
      ? Array.from(row.children).filter((el): el is HTMLElement => el instanceof HTMLElement)
      : [];
  }

  /** The panels, in order; empty when the tabs are a `<nav>` of links. */
  get panels(): HTMLElement[] {
    if (this.querySelector(':scope > nav[slot="tabs"]')) return [];
    return Array.from(this.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el.getAttribute('slot') !== 'tabs',
    );
  }

  connectedCallback() {
    this.addEventListener('click', this._onClick);
    this.addEventListener('keydown', this._onKeydown);
    this.addEventListener('focusout', this._onFocusout);
    // Tabs added or removed later are linked on the next update.
    this._observer ??= new MutationObserver(() => this.requestUpdate());
    this._observer.observe(this, { childList: true, subtree: true });
    super.connectedCallback();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
    this.removeEventListener('keydown', this._onKeydown);
    this.removeEventListener('focusout', this._onFocusout);
    this._observer?.disconnect();
  }

  updated() {
    super.updated();
    this._link();
  }

  /** @internal Sets roles, ids, links and selection; only writes what changed, so the observer settles. */
  _link() {
    const tabs = this.tabs;
    const panels = this.panels;
    const row = this.querySelector<HTMLElement>(':scope > [slot="tabs"]');
    if (!row || row.localName === 'nav') return;
    const selected = Math.min(Math.max(this.selected, 0), Math.max(tabs.length - 1, 0));
    set(row, 'role', 'tablist');
    set(row, 'aria-label', this.label || null);
    tabs.forEach((tab, index) => {
      const panel = panels[index];
      tab.id ||= generateId('tab');
      set(tab, 'role', 'tab');
      set(tab, 'aria-selected', String(index === selected));
      set(tab, 'tabindex', index === selected ? '0' : '-1');
      if (!panel) return;
      panel.id ||= generateId('tabpanel');
      set(tab, 'aria-controls', panel.id);
      set(panel, 'role', 'tabpanel');
      set(panel, 'aria-labelledby', tab.id);
      set(panel, 'tabindex', '0');
      if (index === selected) panel.removeAttribute('hidden');
      else set(panel, 'hidden', '');
    });
  }

  /** @internal */
  _onClick = (event: Event) => {
    const index = this._indexOf(event.target);
    if (index < 0 || index === this.selected) return;
    this.selected = index;
    this.dispatchEvent(new CustomEvent('change', { detail: { selected: index }, bubbles: true }));
  };

  /** @internal Leaving the tab list puts the Tab stop back on the selected tab. */
  _onFocusout = (event: FocusEvent) => {
    const row = this.querySelector(':scope > [slot="tabs"]');
    if (this._indexOf(event.target) >= 0 && !row?.contains(event.relatedTarget as Node | null))
      this._link();
  };

  /**
   * @internal Moves focus only; selection follows Enter, Space or a click. The Tab stop moves with
   * focus, so Tab from any tab goes on to the panel.
   */
  _onKeydown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const index = this._indexOf(event.target);
    if (index < 0) return;
    const tabs = this.tabs;
    const forward = window.getComputedStyle(this).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight';
    const next = {
      [forward]: (index + 1) % tabs.length,
      [backward]: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    for (const [i, tab] of tabs.entries()) set(tab, 'tabindex', i === next ? '0' : '-1');
    tabs[next]?.focus();
  };

  /** @internal */
  _indexOf(target: EventTarget | null) {
    const tabs = this.tabs;
    return target instanceof Element ? tabs.findIndex((tab) => tab.contains(target)) : -1;
  }
}

function set(element: Element, name: string, value: string | null) {
  if (value === null) element.removeAttribute(name);
  else if (element.getAttribute(name) !== value) element.setAttribute(name, value);
}
