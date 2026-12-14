# Cta

Use for a section-level call to action; Hero is the page introduction.

```astro
---
import { Cta } from '@grantcodes/astro/blocks';
---
<Cta heading="Join us" text="Help your neighbourhood." actions={[{ label: 'Get started', href: '/join' }]} />
```

Required heading; optional text, actions [{ label, href }] (the first is a solid button, the rest ghost; script URLs become `#`), align start/center (start), variant page/raised/brand (page). There is no eyebrow. Pass arrays, not strings. The block renders the finished section on the server, links included, so it works without JS. UI Cta renders h2 and links, not command buttons. No slots/events. Supply useful action labels; script URLs become `#`. [UI content](ui-content.md) lists tokens. Schema: ctaBlock.
