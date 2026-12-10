import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesDivider } from './divider.js';

export const Divider = createComponent({
  tagName: 'grantcodes-divider',
  elementClass: GrantCodesDivider,
  react: React,
});
