# Verify by looking

Design is checked on the rendered page, not the source. Batch the checks: take one set of screenshots, fix everything they show, then take the next set.

## Screenshots

Capture full pages at 1440, 768, and 390 px wide from the running dev server or Storybook. Use the project's browser tooling; if it has Playwright:

```js
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
for (const width of [1440, 768, 390]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(process.argv[2], { waitUntil: 'networkidle' });
  await page.screenshot({ path: `shot-${width}.png`, fullPage: true });
}
await browser.close();
```

Very long full-page captures get downscaled when viewed; clip them into screen-height slices to read detail.

## What to look for

- **Squint test:** blurred, the primary element, the secondary, and the section groups still read in order.
- **First screen:** says what it is, for whom, with one fact and the main action visible at 1440 × 900 and 390 × 844.
- **Rhythm:** neighbouring sections differ in tone, alignment, or density; no two brand-tone bands touch.
- **Edges:** section content starts on the same left edge; nothing pokes out of its column (images overlapping text or dividers are a bug).
- **Grids:** no lone item on the last row; no half-empty rows at desktop width.
- **Empty space:** no large blank areas, no section taller than its content needs.
- **Type:** visible steps between heading levels; body lines 45–75 characters; no headings wrapping to five lines.
- **Narrow widths:** at 390 px, one column, buttons easy to tap, nothing scrolls sideways; at 320 px nothing overflows.
- **Content:** no placeholders, invented figures, or lorem ipsum.

## Interaction and access

- Tab through the page: the focus ring is visible on every control, order matches the visual order, nothing is hidden under sticky bars.
- Turn on reduced motion (`prefers-reduced-motion: reduce`): nothing important is hidden or keeps moving.
- Check both colour schemes if the site supports them; body text contrast at least 4.5:1, large text 3:1.

## Optional detector

Impeccable's detector flags many of the patterns in [tells](tells.md) on a rendered page, without an account or AI model:

```sh
DO_NOT_TRACK=1 npx impeccable detect --json http://localhost:4321/
```

`DO_NOT_TRACK=1` turns off its telemetry. Treat findings as prompts to look, not verdicts: fix the ones that match this skill, and say which you leave and why. A clean scan does not prove good hierarchy or rhythm.
