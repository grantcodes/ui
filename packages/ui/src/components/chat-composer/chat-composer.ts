import { GrantCodesChatComposer } from './chat-composer.component.js';

export * from './chat-composer.component.js';
export default GrantCodesChatComposer;

if (!customElements.get('grantcodes-chat-composer')) {
  customElements.define('grantcodes-chat-composer', GrantCodesChatComposer);
}
