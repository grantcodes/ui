import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesDropdown } from './dropdown.js';

export const Dropdown = createComponent({
  tagName: 'grantcodes-dropdown',
  elementClass: GrantCodesDropdown,
  react: React,
  events: {
    onToggle: 'toggle',
    onSelect: 'select',
  },
});
