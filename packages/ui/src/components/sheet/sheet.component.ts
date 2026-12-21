import type { ElenaPropObject } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import {
  type DragSample,
  FLICK_MS,
  nearestSnap,
  releaseSpeed,
  SAMPLE_MS,
  SNAPS,
  type SheetSnap,
} from './sheet.calculations.js';

export type { SheetSnap } from './sheet.calculations.js';

/** The area a sheet covers in its parent, in px from each edge. */
export type SheetInsets = { top: number; right: number; bottom: number; left: number };

const NEXT: Record<SheetSnap, SheetSnap> = { peek: 'half', half: 'full', full: 'peek' };

/** Movement in px before a press becomes a drag. */
const THRESHOLD = 6;

/** Controls inside a drag region keep their own pointer behaviour. */
const CONTROLS =
  'a[href], button, input, select, textarea, label, summary, [contenteditable], [role="button"], [tabindex]:not([tabindex="-1"]), grantcodes-button';

type Drag = {
  pointerId: number;
  startY: number;
  moved: boolean;
  samples: DragSample[];
  startHeight: number;
  heights: Record<SheetSnap, number>;
  max: number;
  /** The page's own inline block-size, put back when the drag ends. */
  inline: string;
};

/**
 * A non-modal bottom sheet over a map or canvas. It sits at the bottom of its parent (give the
 * parent `position: relative`) and rests at one of three stops: `peek` (handle and header),
 * `half` and `full`. The handle, a drag on it or on empty header space, and the arrow keys move
 * it; once it settles it reports the area it covers, so a map can keep its content in view.
 *
 * ```html
 * <div style="position: relative; block-size: 100dvh">
 *   <grantcodes-map …></grantcodes-map>
 *   <grantcodes-sheet aria-label="Places" snap="half">
 *     <button slot="handle" type="button"></button>
 *     <header slot="header"><h2>Places</h2></header>
 *     <grantcodes-scroll-fade>…</grantcodes-scroll-fade>
 *     <footer slot="footer">…</footer>
 *   </grantcodes-sheet>
 * </div>
 * ```
 *
 * Write the regions in that order. The handle is your empty `<button>`; the component names it
 * with the current size and draws its bar. Controls in the header keep working and never start a
 * drag; mark another element `data-sheet-drag` to make it a drag region too. Only the content
 * scrolls. At `peek` the content and footer are hidden.
 *
 * `static` turns the stops, handle and drag off and leaves an in-flow panel with all corners
 * rounded, to restyle as a floating card on wide screens.
 *
 * @displayName Sheet
 * @status alpha
 * @slot - The content, which scrolls; one element, such as a `grantcodes-scroll-fade`.
 * @slot handle - An empty `<button type="button">`: tap, Enter or Space cycles peek → half → full, ArrowUp and ArrowDown step.
 * @slot header - Always shown; empty space in it drags the sheet.
 * @slot footer - Actions pinned below the content; hidden at `peek`.
 * @event {CustomEvent<{ snap: 'peek' | 'half' | 'full' }>} snap-change - When the user moves the sheet to another stop (not when `snap` is set).
 * @event {CustomEvent<SheetInsets>} inset-change - Once the sheet has settled after a move, resize or `static` change, when the area it covers in its parent changed. Never fires mid-drag or mid-transition.
 * @cssprop [--g-sheet-peek-size=auto] - Height at `peek`; `auto` fits the handle and header.
 * @cssprop [--g-sheet-half-size=50%] - Height at `half`, of the parent.
 * @cssprop [--g-sheet-full-size=calc(100% - var(--g-spacing-lg))] - Height at `full`, of the parent.
 * @cssprop [--g-sheet-radius=var(--g-border-radius-lg)] - Outer corner radius; inset parts use it minus the padding.
 * @cssprop [--g-sheet-padding=var(--g-spacing-sm)] - Padding of the header and footer.
 * @cssprop [--g-safe-area-inset-bottom=env(safe-area-inset-bottom)] - Bottom padding, so the regions clear the home indicator on a `viewport-fit=cover` page; a keyboard lift counts towards it. Set `0px` when the parent does not reach the bottom of the screen. Not with `static`.
 * @cssprop [--g-safe-area-inset-left=env(safe-area-inset-left)] - Left padding, for a notch in landscape. Not with `static`.
 * @cssprop [--g-safe-area-inset-right=env(safe-area-inset-right)] - Right padding. Not with `static`.
 * @cssprop --g-sheet-inset-block-end - Set by the sheet on its parent: the covered height from the bottom, in px, once settled.
 */
export class GrantCodesSheet extends Elena(HTMLElement) {
  static tagName = 'grantcodes-sheet';
  static props: (string | ElenaPropObject)[] = ['snap', 'static'];

  /**
   * The stop it rests at: `peek`, `half` or `full`.
   * @property
   */
  snap: SheetSnap = 'half';

  /**
   * Turns off the stops, handle and drag, leaving an in-flow panel to restyle (a floating card on
   * wide screens).
   * @property
   */
  static = false;

  /** @internal */
  _internals: ElementInternals | undefined = this.attachInternals?.();

  /** @internal */
  _drag: Drag | null = null;

  /** @internal A drag just ended, so the click that follows on the handle is not a tap. */
  _dragged = false;

  /** @internal A size transition is running; insets wait for it to end. */
  _settling = false;

  /** @internal */
  _insets: SheetInsets = { top: 0, right: 0, bottom: 0, left: 0 };

  /** @internal */
  _observer?: ResizeObserver;

  /** The area the sheet covered in its parent when it last settled, in px. */
  get insets(): SheetInsets {
    return { ...this._insets };
  }

  /** The handle button (`slot="handle"`). */
  get handle(): HTMLElement | null {
    return this.querySelector(':scope > [slot="handle"]');
  }

  connectedCallback() {
    super.connectedCallback();
    // Defaults on internals, so a consumer's own role still wins.
    if (this._internals) this._internals.role = 'region';
    this.addEventListener('pointerdown', this._onPointerDown);
    this.addEventListener('pointermove', this._onPointerMove);
    this.addEventListener('pointerup', this._onPointerUp);
    this.addEventListener('pointercancel', this._onPointerCancel);
    // Capture, so a click that ends a drag never reaches the handle's own listeners.
    this.addEventListener('click', this._onClick, true);
    this.addEventListener('keydown', this._onKeyDown);
    this.addEventListener('transitionend', this._onTransitionEnd);
    this.addEventListener('transitioncancel', this._onTransitionEnd);
    window.visualViewport?.addEventListener('resize', this._onViewport);
    window.visualViewport?.addEventListener('scroll', this._onViewport);
    if (typeof ResizeObserver === 'function') {
      this._observer ??= new ResizeObserver(this._onResize);
      this._observer.observe(this);
      if (this.parentElement) this._observer.observe(this.parentElement);
    }
    this._onViewport();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('pointerdown', this._onPointerDown);
    this.removeEventListener('pointermove', this._onPointerMove);
    this.removeEventListener('pointerup', this._onPointerUp);
    this.removeEventListener('pointercancel', this._onPointerCancel);
    this.removeEventListener('click', this._onClick, true);
    this.removeEventListener('keydown', this._onKeyDown);
    this.removeEventListener('transitionend', this._onTransitionEnd);
    this.removeEventListener('transitioncancel', this._onTransitionEnd);
    window.visualViewport?.removeEventListener('resize', this._onViewport);
    window.visualViewport?.removeEventListener('scroll', this._onViewport);
    this._observer?.disconnect();
    this._observer = undefined;
    this._drag = null;
    this._state('dragging', false);
  }

  updated() {
    super.updated();
    this.handle?.setAttribute('aria-label', `Sheet size: ${this._current()}. Change size`);
    this._settle();
  }

  /** @internal */
  _current(): SheetSnap {
    return SNAPS.includes(this.snap) ? this.snap : 'half';
  }

  /** @internal Moves to `next` for the user, announcing it. */
  _choose(next: SheetSnap) {
    if (next === this._current()) return;
    this.snap = next;
    this.dispatchEvent(
      new CustomEvent('snap-change', { detail: { snap: next }, bubbles: true, composed: true }),
    );
  }

  /** @internal */
  _state(name: string, on: boolean) {
    try {
      if (on) this._internals?.states.add(name);
      else this._internals?.states.delete(name);
    } catch {
      // Engines without custom states: the sheet still works, with transitions during a drag.
    }
  }

  /** @internal The handle, empty header space or a `data-sheet-drag` element that `target` is in. */
  _region(target: Element): Element | null {
    const handle = this.handle;
    if (handle?.contains(target)) return handle;
    const region = target.closest('[slot="header"], [data-sheet-drag]');
    if (!region || !this.contains(region)) return null;
    if (region.matches('[slot="header"]:not([data-sheet-drag])') && region.parentElement !== this)
      return null;
    const control = target.closest(CONTROLS);
    return control && region.contains(control) ? null : region;
  }

  /** @internal Each stop's height in px, under the drag state so no transition runs. */
  _measure(): Record<SheetSnap, number> {
    const inline = this.style.blockSize;
    this.style.blockSize = '';
    const heights = {} as Record<SheetSnap, number>;
    for (const stop of SNAPS) {
      this._state(`measure-${stop}`, true);
      heights[stop] = this.getBoundingClientRect().height;
      this._state(`measure-${stop}`, false);
    }
    this.style.blockSize = inline;
    return heights;
  }

  /** @internal */
  _onPointerDown = (event: PointerEvent) => {
    if (this.static || this._drag || !event.isPrimary || event.button !== 0) return;
    const region = event.target instanceof Element ? this._region(event.target) : null;
    if (!region) return;
    this._drag = {
      pointerId: event.pointerId,
      startY: event.clientY,
      moved: false,
      samples: [{ y: event.clientY, t: event.timeStamp }],
      startHeight: 0,
      heights: { peek: 0, half: 0, full: 0 },
      max: 0,
      inline: '',
    };
    // Captured now, as an upward drag leaves the sheet before it passes the threshold. The
    // region keeps the capture, so a tap on the handle still clicks it.
    try {
      region.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic pointer that is not active cannot be captured; the drag still follows it here.
    }
  };

  /** @internal */
  _onPointerMove = (event: PointerEvent) => {
    const drag = this._drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dy = drag.startY - event.clientY;
    if (!drag.moved) {
      if (Math.abs(dy) < THRESHOLD) return;
      drag.moved = true;
      // Read before the drag state stops a running transition, so the sheet stays under the finger.
      drag.startHeight = this.getBoundingClientRect().height;
      drag.inline = this.style.blockSize;
      this._state('dragging', true);
      this._settling = false;
      drag.heights = this._measure();
      drag.max = Math.max(
        drag.heights.full,
        this.parentElement?.getBoundingClientRect().height ?? 0,
      );
      document.getSelection()?.removeAllRanges();
    }
    const min = Math.min(drag.heights.peek, drag.startHeight) * 0.8;
    this.style.blockSize = `${Math.min(drag.max, Math.max(min, drag.startHeight + dy))}px`;
    drag.samples.push({ y: event.clientY, t: event.timeStamp });
    while (drag.samples.length > 2 && event.timeStamp - drag.samples[0].t > SAMPLE_MS)
      drag.samples.shift();
  };

  /** @internal */
  _onPointerUp = (event: PointerEvent) => this._endDrag(event, false);

  /** @internal */
  _onPointerCancel = (event: PointerEvent) => this._endDrag(event, true);

  /** @internal Snaps to the stop nearest where the release, carried on by its speed, would land. */
  _endDrag(event: PointerEvent, cancelled: boolean) {
    const drag = this._drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    this._drag = null;
    if (!drag.moved) return;
    this._dragged = true;
    setTimeout(() => {
      this._dragged = false;
    });
    const height = this.getBoundingClientRect().height;
    const speed = cancelled
      ? 0
      : releaseSpeed(drag.samples, { y: event.clientY, t: event.timeStamp });
    const next = nearestSnap(drag.heights, height + speed * FLICK_MS);
    this.style.blockSize = drag.inline;
    this._state('dragging', false);
    this._choose(next);
    this._settle();
  }

  /** @internal */
  _onClick = (event: MouseEvent) => {
    const handle = this.handle;
    if (!handle || !(event.target instanceof Element) || !handle.contains(event.target)) return;
    if (this._dragged) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (!this.static) this._choose(NEXT[this._current()]);
  };

  /** @internal */
  _onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowUp' ? 1 : event.key === 'ArrowDown' ? -1 : 0;
    const handle = this.handle;
    if (
      !step ||
      this.static ||
      !handle ||
      !(event.target instanceof Element) ||
      !handle.contains(event.target)
    )
      return;
    event.preventDefault();
    const next = SNAPS[SNAPS.indexOf(this._current()) + step];
    if (next) this._choose(next);
  };

  /** @internal Reports now, or once the size transition that is starting ends. */
  _settle() {
    if (this._drag?.moved) return;
    this._settling = Boolean(
      this.getAnimations?.().some((animation) => 'transitionProperty' in animation),
    );
    if (!this._settling) this._report();
  }

  /** @internal */
  _onTransitionEnd = (event: TransitionEvent) => {
    if (event.target !== this || this._drag?.moved) return;
    this._settling = false;
    this._report();
  };

  /** @internal */
  _onResize = () => {
    if (!this._drag?.moved && !this._settling) this._report();
  };

  /** @internal Lifts the sheet above an on-screen keyboard that covers the bottom of its parent. */
  _onViewport = () => {
    const viewport = window.visualViewport;
    const area = this.parentElement?.getBoundingClientRect();
    // A pinch zoom also shrinks the visual viewport; only a keyboard should lift the sheet.
    const lift =
      viewport && area && !this.static && viewport.scale <= 1.01
        ? Math.max(
            0,
            Math.round(
              Math.min(area.bottom, window.innerHeight) - (viewport.offsetTop + viewport.height),
            ),
          )
        : 0;
    const value = lift ? `${lift}px` : '';
    if (this.style.getPropertyValue('--_sheet-keyboard') === value) return;
    if (value) this.style.setProperty('--_sheet-keyboard', value);
    else this.style.removeProperty('--_sheet-keyboard');
    this._onResize();
  };

  /** @internal Measures the covered area and announces it when it changed. */
  _report() {
    const area = this.parentElement;
    if (!area) return;
    const outer = area.getBoundingClientRect();
    const box = this.getBoundingClientRect();
    const insets: SheetInsets = { top: 0, right: 0, bottom: 0, left: 0 };
    if (box.width && box.height) {
      // Full width covers the bottom; a narrower card covers the side it sits on.
      if (box.width >= outer.width - 1)
        insets.bottom = Math.max(0, Math.round(outer.bottom - box.top));
      else if (box.left + box.right < outer.left + outer.right)
        insets.left = Math.max(0, Math.round(box.right - outer.left));
      else insets.right = Math.max(0, Math.round(outer.right - box.left));
    }
    const last = this._insets;
    if (
      insets.top === last.top &&
      insets.right === last.right &&
      insets.bottom === last.bottom &&
      insets.left === last.left &&
      area.style.getPropertyValue('--g-sheet-inset-block-end')
    )
      return;
    this._insets = insets;
    area.style.setProperty('--g-sheet-inset-block-end', `${insets.bottom}px`);
    this.dispatchEvent(
      new CustomEvent('inset-change', { detail: { ...insets }, bubbles: true, composed: true }),
    );
  }
}
