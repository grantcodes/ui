import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesShape } from './shape.js';

export const Shape = createComponent({
  tagName: 'grantcodes-shape',
  elementClass: GrantCodesShape,
  react: React,
});
