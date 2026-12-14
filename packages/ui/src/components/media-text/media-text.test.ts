import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './media-text.js';

describe('grantcodes-media-text', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('reflects reverse and variant for the CSS', async () => {
    element = await fixture('grantcodes-media-text', { reverse: true, variant: 'brand' });
    assert.equal(element.shadowRoot, null);
    assert.ok(element.hasAttribute('reverse'));
    assert.equal(element.getAttribute('variant'), 'brand');
  });
});
