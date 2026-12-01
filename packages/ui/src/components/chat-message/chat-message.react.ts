import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatMessage } from './chat-message.js';

export const ChatMessage = createComponent({
  tagName: 'grantcodes-chat-message',
  elementClass: GrantCodesChatMessage,
  react: React,
});
