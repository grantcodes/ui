import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesList, GrantCodesListItem } from './list.js';

export const List = createComponent({
  tagName: 'grantcodes-list',
  elementClass: GrantCodesList,
  react: React,
});

export const ListItem = createComponent({
  tagName: 'grantcodes-list-item',
  elementClass: GrantCodesListItem,
  react: React,
});
