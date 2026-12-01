import { GrantCodesChatReasoning } from './chat-reasoning.component.js';

export * from './chat-reasoning.component.js';
export default GrantCodesChatReasoning;

if (!customElements.get('grantcodes-chat-reasoning')) {
  customElements.define('grantcodes-chat-reasoning', GrantCodesChatReasoning);
}
