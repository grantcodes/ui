import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatReasoning } from './chat-reasoning.js';

export const ChatReasoning = createComponent({
  tagName: 'grantcodes-chat-reasoning',
  elementClass: GrantCodesChatReasoning,
  react: React,
});
