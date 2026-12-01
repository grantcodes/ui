import { GrantCodesChatMarkdown } from './chat-markdown.component.js';

export * from './chat-markdown.component.js';
export default GrantCodesChatMarkdown;

if (!customElements.get('grantcodes-chat-markdown')) {
  customElements.define('grantcodes-chat-markdown', GrantCodesChatMarkdown);
}
