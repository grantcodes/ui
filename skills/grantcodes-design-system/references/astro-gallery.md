# Gallery

Use for a photo grid or horizontal filmstrip, not a carousel.

```astro
---
import { Gallery } from '@grantcodes/astro/blocks';
---
<Gallery images={[{ src: '/garden.jpg', alt: 'Community garden', caption: 'Spring planting' }]} filmstrip />
```

images: { src, alt?, caption? }[]. filmstrip defaults false. Writes a UI Gallery of `<figure>`s (caption as `<figcaption>`) and, outside filmstrip, a wide Container. Provide useful alt; omitted alt becomes empty. The block does not expose intrinsic dimensions or a lightbox; write a [UI gallery](ui-media.md) directly when you need either.

Static HTML; a small script makes the filmstrip a focusable, named scroll region. Uses spacing-xl/2xl. Schema: galleryBlock (images, filmstrip).
