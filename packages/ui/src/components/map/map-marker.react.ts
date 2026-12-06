import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesMapMarker } from './map-marker.js';

export const MapMarker = createComponent({
  tagName: 'grantcodes-map-marker',
  elementClass: GrantCodesMapMarker,
  react: React,
});
