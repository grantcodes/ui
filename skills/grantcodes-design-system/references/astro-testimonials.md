# Testimonials

Use for attributed quotes; native blockquote gives finer structure.

```astro
---
import { Testimonials } from '@grantcodes/astro/blocks';
---
<Testimonials items={[{ quote: 'Easy to collaborate', name: 'Ada', company: 'Example' }]} layout="cards" />
```

Required items: { quote, name, role?, company?, avatar? }[]. Optional heading, layout cards/list (cards default). Section props: align start/center (start), variant page/raised/brand (page). Writes UI Testimonials markup: a list of figures with a server-rendered Person. Quote is escaped text, not HTML. Preserve attribution and image permissions. No slots/events; static SSR. [UI content hooks](ui-content.md). Schema: testimonialsBlock.
