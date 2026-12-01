import type { EventName } from '@lit/react';
import { createComponent } from '@lit/react';
import React from 'react';
import { GrantCodesChatComposer } from './chat-composer.js';

export const ChatComposer = createComponent({
  tagName: 'grantcodes-chat-composer',
  elementClass: GrantCodesChatComposer,
  react: React,
  events: {
    onChatSubmit: 'chat-submit' as EventName<CustomEvent<{ content: string }>>,
    onChatStop: 'chat-stop' as EventName<CustomEvent<undefined>>,
  },
});
