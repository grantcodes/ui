import { type ElenaPropObject, html, nothing } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { restoreNested } from '../../lib/restore-nested.js';
import '../avatar/avatar.js';

/**
 * A person's avatar, name, job and company, with an optional line of description.
 *
 * ```html
 * <grantcodes-person name="Ada Lovelace" job="Analyst" company="Analytical Engines" avatar="/ada.jpg"></grantcodes-person>
 * ```
 *
 * @displayName Person
 * @status beta
 */
export class GrantCodesPerson extends Elena(HTMLElement) {
  static tagName = 'grantcodes-person';
  static props: (string | ElenaPropObject)[] = ['name', 'job', 'company', 'description', 'avatar', 'alt', 'size'];

  /**
   * @property
   */
  name = '';

  /**
   * Job title.
   * @property
   */
  job = '';

  /**
   * @property
   */
  company = '';

  /**
   * A short line under the name, such as a quote attribution.
   * @property
   */
  description = '';

  /**
   * Avatar image URL.
   * @property
   */
  avatar = '';

  /**
   * Accessible name of the avatar, when it should differ from `name`.
   * @property
   */
  alt = '';

  /**
   * Avatar size.
   * @property
   */
  size: 'small' | 'medium' | 'large' = 'medium';

  updated() {
    super.updated();
    restoreNested(this);
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const details = [this.job, this.company].filter(Boolean).join(', ');
    return html`
      <grantcodes-avatar src="${this.avatar}" name="${this.name}" alt="${this.alt}" size="${this.size}"></grantcodes-avatar>
      <div class="meta">
        <cite class="name">${this.name}</cite>
        ${details ? html`<span class="details">${details}</span>` : nothing}
        ${this.description ? html`<span class="description">${this.description}</span>` : nothing}
      </div>
    `;
  }
}
