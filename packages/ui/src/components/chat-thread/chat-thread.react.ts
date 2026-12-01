import type { EventName } from '@lit/react';
import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatThread } from './chat-thread.js';

export const ChatThread = createComponent({
  tagName: 'grantcodes-chat-thread',
  elementClass: GrantCodesChatThread,
  react: React,
  events: {
    onChatRetry: 'chat-retry' as EventName<CustomEvent<undefined>>,
  },
});
