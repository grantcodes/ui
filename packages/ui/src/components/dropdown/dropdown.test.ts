import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesDropdown } from './dropdown.component.js';
import './dropdown.js';

describe('grantcodes-dropdown', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('turns the menu into a popover menu its trigger opens', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment(
          '<grantcodes-dropdown><button slot="trigger">Menu</button><div slot="menu"><button>One</button><a href="/two">Two</a><button disabled>Three</button></div></grantcodes-dropdown>',
        ),
    );
    document.body.append(container);
    const dropdown = container.querySelector('grantcodes-dropdown') as GrantCodesDropdown;
    const menu = dropdown.menu as HTMLElement;
    const trigger = dropdown.trigger as HTMLElement;

    assert.equal(dropdown.shadowRoot, null);
    assert.equal(menu.getAttribute('popover'), 'auto');
    assert.equal(menu.getAttribute('role'), 'menu');
    assert.equal(trigger.getAttribute('popovertarget'), menu.id);
    assert.equal(trigger.getAttribute('aria-haspopup'), 'menu');
    assert.deepEqual(
      [...menu.children].map((item) => [item.getAttribute('role'), (item as HTMLElement).tabIndex]),
      [
        ['menuitem', -1],
        ['menuitem', -1],
        ['menuitem', -1],
      ],
    );
    assert.deepEqual(
      dropdown.items.map((item) => item.textContent),
      ['One', 'Two'],
    );
  });
});
