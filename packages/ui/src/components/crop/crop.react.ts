import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesCrop } from './crop.js';

export const Crop = createComponent({
  tagName: 'grantcodes-crop',
  elementClass: GrantCodesCrop,
  react: React,
});
