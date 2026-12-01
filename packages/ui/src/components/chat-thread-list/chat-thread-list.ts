import { GrantCodesChatThreadList } from './chat-thread-list.component.js';

export * from './chat-thread-list.component.js';
export default GrantCodesChatThreadList;

if (!customElements.get('grantcodes-chat-thread-list')) {
  customElements.define('grantcodes-chat-thread-list', GrantCodesChatThreadList);
}
