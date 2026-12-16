import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import './list.js';

// happy-dom does not apply @scope, so the dividers are checked in list.stories.ts.
describe('grantcodes-list', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('leaves its native list, rows and their regions in light DOM', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment(
          '<grantcodes-list plain><ol><li><grantcodes-list-item><span slot="start">A</span><a href="/a">Title</a></grantcodes-list-item></li></ol></grantcodes-list>',
        ),
    );
    document.body.append(container);
    const list = container.querySelector('grantcodes-list') as HTMLElement;
    const item = container.querySelector('grantcodes-list-item') as HTMLElement;

    assert.equal(list.shadowRoot, null);
    assert.equal(item.shadowRoot, null);
    assert.ok(list.hasAttribute('plain'));
    assert.equal(list.firstElementChild?.localName, 'ol');
    assert.equal(item.parentElement?.localName, 'li');
    assert.deepEqual(
      [...item.children].map((child) => child.localName),
      ['span', 'a'],
    );
  });

  it('adds no role, so the native ol and li give the semantics', () => {
    container = document.createElement('div');
    container.innerHTML =
      '<grantcodes-list><ul><li><grantcodes-list-item>Row</grantcodes-list-item></li></ul></grantcodes-list>';
    document.body.append(container);
    const list = container.querySelector('grantcodes-list') as HTMLElement & { _internals?: unknown };
    const item = container.querySelector('grantcodes-list-item') as HTMLElement & { _internals?: unknown };

    assert.equal(list.getAttribute('role'), null);
    assert.equal(item.getAttribute('role'), null);
    assert.equal(list._internals, undefined);
    assert.equal(item._internals, undefined);
  });
});
