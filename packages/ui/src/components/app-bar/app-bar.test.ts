import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesAppBar } from './app-bar.component.js';
import './app-bar.js';

describe('grantcodes-app-bar', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('leaves its regions in light DOM, links the toggle to the nav and reflects its props', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment(
          '<grantcodes-app-bar color="primary" sticky><a slot="logo" href="/">Logo</a><ul slot="nav"><li>A</li></ul><button slot="toggle">Menu</button></grantcodes-app-bar>',
        ),
    );
    document.body.append(container);
    const appBar = container.querySelector('grantcodes-app-bar') as GrantCodesAppBar;
    const nav = appBar.querySelector('[slot="nav"]') as HTMLElement;
    const toggle = appBar.querySelector('[slot="toggle"]') as HTMLElement;

    assert.equal(appBar.shadowRoot, null);
    assert.equal(appBar.getAttribute('color'), 'primary');
    assert.ok(appBar.hasAttribute('sticky'));
    assert.ok(nav.id);
    assert.equal(toggle.getAttribute('aria-controls'), nav.id);
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  });
});
