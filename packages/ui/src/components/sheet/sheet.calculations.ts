/** The sheet's stops, smallest first. */
export const SNAPS = ['peek', 'half', 'full'] as const;

export type SheetSnap = (typeof SNAPS)[number];

/** A release keeps travelling this many ms at its speed, so a flick reaches the next stop. */
export const FLICK_MS = 200;

/** Only movement this recent (ms) counts toward the release speed. */
export const SAMPLE_MS = 100;

export type DragSample = { y: number; t: number };

/**
 * Upward speed in px/ms over the last {@link SAMPLE_MS} before `release`, so a finger held
 * still before letting go does not flick.
 */
export function releaseSpeed(samples: DragSample[], release: DragSample): number {
  const first = samples.find((sample) => release.t - sample.t <= SAMPLE_MS) ?? release;
  return (first.y - release.y) / Math.max(16, release.t - first.t);
}

/** The stop whose height is closest to `height`. */
export function nearestSnap(heights: Record<SheetSnap, number>, height: number): SheetSnap {
  return SNAPS.reduce((best, stop) =>
    Math.abs(heights[stop] - height) < Math.abs(heights[best] - height) ? stop : best,
  );
}
