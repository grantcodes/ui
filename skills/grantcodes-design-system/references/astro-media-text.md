# MediaText

Use for paired media/text, rather than a full-width Hero.

```astro
---
import { MediaText } from '@grantcodes/astro/blocks';
---
<MediaText title="Our space" text="Room to build together" media={{ src: '/space.jpg', alt: 'Workshop benches', kind: 'image' }} cta={{ label: 'Visit', href: '/visit' }} />
```

Required title/text/media { src, alt?, kind?: image|video }; optional reverse false, cta { label, href }, variant page/raised/brand (page). The block writes the UI MediaText markup (an `img` or `video` with `slot="media"`, an h2, a paragraph and a server-rendered button). Write UI MediaText yourself when you need width/height/poster/loading or captions. Supply alt and safe media URLs.

No slots/events, static SSR. h2 and paragraph text are escaped. [UI content hooks](ui-content.md). Schema: mediaTextBlock.
