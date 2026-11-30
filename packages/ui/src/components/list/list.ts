import { GrantCodesList } from './list.component.js';
import { GrantCodesListItem } from './list-item.component.js';

export * from './list.component.js';
export * from './list-item.component.js';
export default GrantCodesList;

customElements.define('grantcodes-list', GrantCodesList);
customElements.define('grantcodes-list-item', GrantCodesListItem);
