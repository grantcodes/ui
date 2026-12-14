import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import './list.js';

describe('grantcodes-list', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('leaves its rows and their regions in light DOM', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment(
          '<grantcodes-list plain><grantcodes-list-item><span slot="start">A</span><a href="/a">Title</a></grantcodes-list-item></grantcodes-list>',
        ),
    );
    document.body.append(container);
    const list = container.querySelector('grantcodes-list') as HTMLElement;
    const item = container.querySelector('grantcodes-list-item') as HTMLElement;

    assert.equal(list.shadowRoot, null);
    assert.equal(item.shadowRoot, null);
    assert.ok(list.hasAttribute('plain'));
    assert.deepEqual(
      [...item.children].map((child) => child.localName),
      ['span', 'a'],
    );
  });
});
