// Only ever loaded with import(): a static import would ship MapLibre to every barrel consumer.
import * as maplibreExports from 'maplibre-gl';
import styles from 'maplibre-gl/dist/maplibre-gl.css' with { type: 'css' };

// maplibre-gl v5 is a UMD bundle; some bundlers expose its exports only on `default`.
const maplibregl = (
  'Map' in maplibreExports ? maplibreExports : (maplibreExports as { default?: unknown }).default
) as typeof maplibreExports;

export { maplibregl, styles };
