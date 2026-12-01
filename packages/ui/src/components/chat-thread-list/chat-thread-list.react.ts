import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatThreadList } from './chat-thread-list.js';

export const ChatThreadList = createComponent({
  tagName: 'grantcodes-chat-thread-list',
  elementClass: GrantCodesChatThreadList,
  react: React,
});
