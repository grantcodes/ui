import { GrantCodesChatMessage } from './chat-message.component.js';

export * from './chat-message.component.js';
export default GrantCodesChatMessage;

if (!customElements.get('grantcodes-chat-message')) {
  customElements.define('grantcodes-chat-message', GrantCodesChatMessage);
}
