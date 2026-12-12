import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import type { GrantCodesContainer } from './container.component.js';
import './container.js';

describe('grantcodes-container', () => {
  let element: GrantCodesContainer;

  afterEach(() => cleanup(element));

  it('adds no attributes by default', async () => {
    element = await fixture<GrantCodesContainer>('grantcodes-container');
    assert.equal(element.shadowRoot, null);
    assert.equal(element.hasAttribute('width'), false);
    assert.equal(element.hasAttribute('nopad'), false);
  });

  it('reflects width and nopad for the CSS', async () => {
    element = await fixture<GrantCodesContainer>('grantcodes-container', { width: 'prose', nopad: true });
    assert.equal(element.getAttribute('width'), 'prose');
    assert.equal(element.hasAttribute('nopad'), true);
  });
});
