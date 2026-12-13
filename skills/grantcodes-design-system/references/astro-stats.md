# Stats

Use for headline metrics; SplitBar is for proportions.

```astro
---
import { Stats } from '@grantcodes/astro/blocks';
---
<Stats heading="Our impact" items={[{ label: 'Projects', value: '42', context: 'This year' }]} />
```

Required items: { label, value, context? }[]; value is a string. Optional heading, columns (default 4; schema integer 1–6). Section props: align start/center (start), variant page/raised/brand (page). Writes UI Stats markup (a `<dl>`); no arithmetic, slots or events. Pair every value with a meaningful label. Static SSR. [UI content hooks](ui-content.md). Schema: statsBlock.
