# LogoCloud

Use for partner/customer marks; Gallery is for photos.

```astro
---
import { LogoCloud } from '@grantcodes/astro/blocks';
---
<LogoCloud heading="Partners" logos={[{ name: 'Example', src: '/example.svg', href: '/partners/example' }]} />
```

Required logos: { name, src, alt?, href? }[]. Optional heading (a plain sentence-case label). Section props: align start/center (start), variant page/raised/brand (page). Writes UI LogoCloud markup; a logo's name is its default alt. Supply real accessible names and approved image assets/URLs. No slots/events; static SSR. [UI content hooks](ui-content.md). Schema: logoCloudBlock.
