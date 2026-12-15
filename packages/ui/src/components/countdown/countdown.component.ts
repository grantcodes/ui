import { type ElenaPropObject, html, nothing } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';

export interface CountdownLabels {
  days?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
}

const DEFAULT_LABELS: Required<CountdownLabels> = { days: 'days', hours: 'hours', minutes: 'minutes', seconds: 'seconds' };

const unit = (value: string | number, label: string) => html`
  <div class="unit">
    <span class="value">${value}</span>
    <span class="label">${label}</span>
  </div>
`;

/**
 * Days, hours and minutes (and optionally seconds) until a date, then a message once it has
 * passed.
 *
 * ```html
 * <grantcodes-countdown target="2030-01-01T00:00:00Z" seconds></grantcodes-countdown>
 * ```
 *
 * @displayName Countdown
 * @status beta
 */
export class GrantCodesCountdown extends Elena(HTMLElement) {
  static tagName = 'grantcodes-countdown';
  static props: (string | ElenaPropObject)[] = ['target', 'labels', 'ended', 'seconds'];

  /**
   * The date and time to count down to, as ISO 8601.
   * @property
   */
  target = '';

  /**
   * Unit labels, as JSON in the attribute: `{"days":"jours","hours":"heures"}`. Missing ones
   * stay English.
   * @property
   */
  labels: CountdownLabels = {};

  /**
   * Shown once the target has passed.
   * @property
   */
  ended = 'The event has started!';

  /**
   * Adds a seconds unit and ticks every second.
   * @property
   */
  seconds = false;

  /** @internal */
  _left: { days: number; hours: string; minutes: string; seconds: string } | null = null;

  /** @internal */
  _past = false;

  /** @internal */
  _interval: ReturnType<typeof setInterval> | undefined;

  /** @internal What the timer was last started for. */
  _started = '';

  /** @internal Shown values, to replay the change animation only on units that changed. */
  _shown: string[] = [];

  connectedCallback() {
    this._tick();
    super.connectedCallback();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._interval);
    this._started = '';
  }

  updated() {
    super.updated();
    const key = `${this.target}|${this.seconds}`;
    if (key !== this._started) {
      this._started = key;
      clearInterval(this._interval);
      this._tick();
      if (!this._past) this._interval = setInterval(() => this._tick(), this.seconds ? 1000 : 60_000);
    }
    this._replay();
  }

  /** @internal */
  _tick() {
    const diff = this.target ? new Date(this.target).getTime() - Date.now() : Number.NaN;
    this._past = diff <= 0;
    this._left = null;
    if (this._past) clearInterval(this._interval);
    else if (!Number.isNaN(diff)) {
      const totalSeconds = Math.floor(diff / 1000);
      const totalMinutes = Math.floor(totalSeconds / 60);
      const totalHours = Math.floor(totalMinutes / 60);
      const pad = (n: number) => String(n).padStart(2, '0');
      this._left = {
        days: Math.floor(totalHours / 24),
        hours: pad(totalHours % 24),
        minutes: pad(totalMinutes % 60),
        seconds: pad(totalSeconds % 60),
      };
    }
    // Before the first update the connect renders these values itself.
    if (this._started) this.requestUpdate();
  }

  /** @internal Elena patches the text in place, so restart the animation of each changed value. */
  _replay() {
    const values = [...this.querySelectorAll<HTMLElement>('.value')];
    values.forEach((value, index) => {
      const text = value.textContent ?? '';
      if (this._shown[index] !== undefined && this._shown[index] !== text) {
        for (const animation of value.getAnimations?.() ?? []) {
          animation.cancel();
          animation.play();
        }
      }
      this._shown[index] = text;
    });
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    if (!this.target) return nothing;
    if (this._past) return html`<div class="ended">${this.ended}</div>`;
    const left = this._left;
    const labels = { ...DEFAULT_LABELS, ...this.labels };
    return html`
      <div class="units" role="timer" aria-label="Countdown">
        ${unit(left?.days ?? '---', labels.days)} ${unit(left?.hours ?? '--', labels.hours)}
        ${unit(left?.minutes ?? '--', labels.minutes)} ${this.seconds ? unit(left?.seconds ?? '--', labels.seconds) : nothing}
      </div>
    `;
  }
}
