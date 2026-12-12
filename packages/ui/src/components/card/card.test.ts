import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './card.js';

describe('grantcodes-card', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('leaves its regions in light DOM', async () => {
    element = document.createElement('grantcodes-card');
    element.append(Object.assign(document.createElement('h3'), { slot: 'header' }), document.createElement('p'));
    document.body.append(element);
    assert.equal(element.shadowRoot, null);
    assert.deepEqual(
      [...element.children].map((child) => child.localName),
      ['h3', 'p'],
    );
  });

  it('reflects flat for the CSS', async () => {
    element = await fixture('grantcodes-card', { flat: true });
    assert.ok(element.hasAttribute('flat'));
  });
});
