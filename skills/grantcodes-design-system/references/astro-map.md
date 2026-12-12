# MapEmbed

Use for a location embed, not a map SDK. Provide a textual address and a normal map link as an accessible/no-JS alternative.

```astro
---
import { MapEmbed } from '@grantcodes/astro/blocks';
---
<MapEmbed lat={51.5} lng={-0.12} label="Workshop location" zoom={14} height="20rem" directionsUrl="https://www.openstreetmap.org/" />
```

Required lat/lng (number|string). Optional zoom (14; schema integer 1–18), label, directionsUrl, height. Converts coordinates to strings and directionsUrl to UI `directions`. Writes a UI Map tag that renders in the browser, holding its height until then; there is no SSR map content. No markers. No slots/events. OpenStreetMap tiles are third-party requests: consider consent and `img-src`/`connect-src` policy. [UI map hooks](ui-content.md). Schema: mapBlock.
