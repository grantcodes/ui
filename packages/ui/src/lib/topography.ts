/** A ring corner for {@link topographyPaths}. */
export type TopographyCorner = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

const SIZE = 100;
const POINTS = 24;

/** Small seeded PRNG (mulberry32), so a seed always gives the same rings. */
function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Smooth noise over 0–1: a few sine harmonics with random phases, scaled to roughly -1..1.
 * `closed` makes it loop, so the value at 1 meets the value at 0 (for shapes that go all the way round).
 */
function noise(next: () => number, harmonics: number, closed = false) {
  const cycle = closed ? Math.PI * 2 : Math.PI;
  const waves = Array.from({ length: harmonics }, (_, i) => ({
    frequency: i + 1,
    phase: next() * Math.PI * 2,
    amplitude: (next() * 0.5 + 0.5) / (i + 1),
  }));
  const total = waves.reduce((sum, w) => sum + w.amplitude, 0);
  return (t: number) =>
    waves.reduce((sum, w) => sum + w.amplitude * Math.sin(t * cycle * w.frequency + w.phase), 0) / total;
}

const round = (n: number) => Math.round(n * 10) / 10;

/** One Catmull-Rom segment from p1 to p2 as an SVG cubic command. */
function segment(p0: number[], p1: number[], p2: number[], p3: number[]) {
  const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
  const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
  return `C${round(c1[0])} ${round(c1[1])} ${round(c2[0])} ${round(c2[1])} ${round(p2[0])} ${round(p2[1])}`;
}

/** Catmull-Rom curve through points, as an open SVG path (`line`) and one closed back to the corner (`fill`). */
function toPaths(points: [number, number][]) {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
  let d = `${round(points[0][0])} ${round(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) d += segment(at(i - 1), at(i), at(i + 1), at(i + 2));
  // The fill needs the straight edges back to the corner; the outline must not draw them.
  return { fill: `M0 0L${d}Z`, line: `M${d}` };
}

const TRANSFORMS = {
  'top-left': '',
  'top-right': `translate(${SIZE} 0) scale(-1 1)`,
  'bottom-left': `translate(0 ${SIZE}) scale(1 -1)`,
  'bottom-right': `translate(${SIZE} ${SIZE}) scale(-1 -1)`,
} satisfies Record<TopographyCorner, string>;

/**
 * Nested topography rings radiating from a corner of a 100×100 box, outermost first.
 * Every ring follows one shared noise curve plus a small wobble of its own, so neighbours never cross.
 */
export function topographyPaths(seed: number, rings = 6) {
  const next = random(seed);
  const shared = noise(next, 4);
  const paths = Array.from({ length: rings }, (_, i) => {
    const own = noise(next, 3);
    // Noise can stretch a ring by 27%, so the outer ring stays inside the box and never shows its edge.
    const radius = (SIZE * 0.78 * (rings - i)) / rings;
    const points = Array.from({ length: POINTS + 1 }, (_, p): [number, number] => {
      const t = p / POINTS;
      const angle = (t * Math.PI) / 2;
      const r = radius * (1 + 0.22 * shared(t) + 0.05 * own(t));
      return [r * Math.cos(angle), r * Math.sin(angle)];
    });
    // How far the ring reaches from its corner, with room for curve overshoot and the stroke.
    const extent = Math.min(SIZE, Math.ceil(Math.max(...points.flat()) + 2));
    return { ...toPaths(points), extent };
  });
  return { paths, transform: (corner: TopographyCorner) => TRANSFORMS[corner] };
}

/**
 * A closed organic blob filling a 100×100 box, as an SVG path. The radius wanders up to 20% either side
 * of the mean, staying inside the box.
 */
export function blobPath(seed: number) {
  const next = random(seed);
  const wobble = noise(next, 3, true);
  const points = Array.from({ length: POINTS }, (_, p): [number, number] => {
    const t = p / POINTS;
    const angle = t * Math.PI * 2;
    const r = 41 * (1 + 0.2 * wobble(t));
    return [50 + r * Math.cos(angle), 50 + r * Math.sin(angle)];
  });
  const at = (i: number) => points[(i + POINTS) % POINTS];
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let i = 0; i < POINTS; i++) d += segment(at(i - 1), at(i), at(i + 1), at(i + 2));
  return `${d}Z`;
}
