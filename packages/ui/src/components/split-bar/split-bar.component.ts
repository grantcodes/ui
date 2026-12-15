import { type ElenaPropObject, html, nothing } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { calculateSegments, type SplitSegment } from './split-bar.calculations.js';

/**
 * A single bar split into coloured shares, with a legend of percentages.
 *
 * ```html
 * <grantcodes-split-bar segments='[{"id":"a","label":"Rent","value":3},{"id":"b","label":"Food","value":1}]'></grantcodes-split-bar>
 * ```
 *
 * @displayName Split bar
 * @status beta
 */
export class GrantCodesSplitBar extends Elena(HTMLElement) {
  static tagName = 'grantcodes-split-bar';
  static props: (string | ElenaPropObject)[] = ['segments'];

  /**
   * Segments and their relative weights, as JSON in the attribute:
   * `[{"id":"a","label":"Rent","value":3,"color":"…"}]`. Colours default to the theme's.
   * @property
   */
  segments: SplitSegment[] = [];

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    const segments = calculateSegments(this.segments ?? []);
    return html`
      <div class="bar" aria-hidden="true">
        ${segments.map(
          ({ id, share, color }) =>
            html`<span class="segment" style="--_share: ${share * 100}%; --_color: ${color}" data-segment-id="${id}"></span>`,
        )}
      </div>
      ${
        segments.length
          ? html`<ul class="legend" role="list">
              ${segments.map(
                ({ id, label, color, percentage }) => html`
                  <li class="item" data-segment-id="${id}">
                    <span class="swatch" style="--_color: ${color}" aria-hidden="true"></span>
                    <span class="percentage">${percentage}%</span>
                    <span class="label">${label}</span>
                  </li>
                `,
              )}
            </ul>`
          : nothing
      }
    `;
  }
}
