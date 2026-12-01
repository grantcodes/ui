import { GrantCodesChatTool } from './chat-tool.component.js';

export * from './chat-tool.component.js';
export default GrantCodesChatTool;

if (!customElements.get('grantcodes-chat-tool')) {
  customElements.define('grantcodes-chat-tool', GrantCodesChatTool);
}
