import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatMarkdown } from './chat-markdown.js';

export const ChatMarkdown = createComponent({
  tagName: 'grantcodes-chat-markdown',
  elementClass: GrantCodesChatMarkdown,
  react: React,
});
