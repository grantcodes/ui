import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesBlob } from './blob.js';

export const Blob = createComponent({
  tagName: 'grantcodes-blob',
  elementClass: GrantCodesBlob,
  react: React,
});
