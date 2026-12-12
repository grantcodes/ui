import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesBreadcrumb } from './breadcrumb.js';

export const Breadcrumb = createComponent({
  tagName: 'grantcodes-breadcrumb',
  elementClass: GrantCodesBreadcrumb,
  react: React,
});
