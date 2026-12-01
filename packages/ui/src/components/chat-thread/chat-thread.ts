import { GrantCodesChatThread } from './chat-thread.component.js';

export * from './chat-thread.component.js';
export default GrantCodesChatThread;

if (!customElements.get('grantcodes-chat-thread')) {
  customElements.define('grantcodes-chat-thread', GrantCodesChatThread);
}
