import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './icon.js';

describe('grantcodes-icon', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('keeps its svg child in light DOM', async () => {
    element = document.createElement('grantcodes-icon');
    element.append(document.createElementNS('http://www.w3.org/2000/svg', 'svg'));
    document.body.append(element);
    assert.equal(element.shadowRoot, null);
    assert.equal(element.querySelector(':scope > svg')?.localName, 'svg');
  });
});
