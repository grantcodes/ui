# Hero

Use for a page introduction; Cta is for an in-page action. Import the Astro block.

```astro
---
import { Hero } from '@grantcodes/astro/blocks';
---
<Hero title="Build together" subtitle="Local projects" button="Explore" href="/projects" size="lg" align="center" shape={{ corner: 'bottom-left', animated: true }} />
```

Required title. Optional subtitle, image, id, button, href, size sm/md/lg, align start/center (start), variant brand/plain (brand: a flat brand surface; plain: the page background), shape `{ corner?, seed?, animated? }` (topography rings in the `background` slot; corner top-right/top-left/bottom-right/bottom-left, default top-right; without a seed the rings change on every load, with one they are server-rendered; animated drifts them, off under reduced motion). The block puts an optional image in Hero's `media` slot (beside the text on wide screens) and forwards children: `slot="media"` (your own `<img alt="…">` or a `grantcodes-blob`), `slot="background"` (a `grantcodes-shape`) and the default slot. CTA needs both button and href. The `image` prop is decorative (alt=""); for meaningful media pass your own `<img slot="media" alt="…">` as a child. Hero renders h1; maintain page hierarchy. Static SSR, no hydration by default. See [UI content hooks](ui-content.md). Schema export: heroBlock.
