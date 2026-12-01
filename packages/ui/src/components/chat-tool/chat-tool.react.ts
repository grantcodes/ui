import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatTool } from './chat-tool.js';

export const ChatTool = createComponent({
  tagName: 'grantcodes-chat-tool',
  elementClass: GrantCodesChatTool,
  react: React,
});
