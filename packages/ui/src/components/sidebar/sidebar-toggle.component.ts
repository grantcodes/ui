import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import type { GrantCodesSidebar } from './sidebar.component.js';
import { restoreNested } from '../../lib/restore-nested.js';
import '../menu-toggle/menu-toggle.js';

/**
 * The menu button that opens a grantcodes-sidebar's drawer. It shows only while that sidebar
 * is a drawer.
 *
 * @displayName Sidebar toggle
 * @status beta
 */
export class GrantCodesSidebarToggle extends Elena(HTMLElement) {
  static tagName = 'grantcodes-sidebar-toggle';
  static props: (string | ElenaPropObject)[] = ['for', 'flush'];

  /**
   * `id` of the grantcodes-sidebar it opens.
   * @property
   */
  for = '';

  /**
   * Passed to the menu toggle: pulls that end out to the icon, so the toggle at the start or end
   * of a row lines its icon up with the content beside it.
   * @property
   */
  flush: '' | 'start' | 'end' | 'both' = '';

  /** @internal */
  _sidebar: GrantCodesSidebar | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._onClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._onClick);
    this._watch(null);
  }

  updated() {
    super.updated();
    restoreNested(this);
    const root = this.getRootNode() as ParentNode;
    const sidebar = this.for ? root.querySelector<GrantCodesSidebar>(`grantcodes-sidebar#${CSS.escape(this.for)}`) : null;
    this._watch(sidebar);
    this._refresh();
  }

  /** @internal */
  _watch(sidebar: GrantCodesSidebar | null) {
    if (sidebar === this._sidebar) return;
    for (const type of ['drawer-toggle', 'sidebar-presentation-change'])
      this._sidebar?.removeEventListener(type, this._refresh);
    this._sidebar = sidebar;
    for (const type of ['drawer-toggle', 'sidebar-presentation-change'])
      sidebar?.addEventListener(type, this._refresh);
  }

  /**
   * @internal Updates the menu toggle in place rather than re-rendering, so its button keeps
   * focus. A microtask, so the sidebar has applied the change first.
   */
  _refresh = () =>
    queueMicrotask(() => {
      const sidebar = this._sidebar;
      this.hidden = !sidebar?.compact;
      const toggle = this.querySelector<HTMLElement & { expanded: boolean }>('grantcodes-menu-toggle');
      if (toggle) toggle.expanded = Boolean(sidebar?.open);
    });

  /** @internal */
  _onClick = () => {
    const sidebar = this._sidebar;
    const button = this.querySelector<HTMLElement>('button');
    if (sidebar) sidebar.requestOpen(!sidebar.open, button ?? this);
  };

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    return html`<grantcodes-menu-toggle controls="${this.for}" flush="${this.flush}"></grantcodes-menu-toggle>`;
  }
}
