import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './badge.js';

describe('grantcodes-badge', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('is a light-DOM element that keeps its text', async () => {
    element = await fixture('grantcodes-badge', { textContent: '4' });
    assert.equal(element.shadowRoot, null);
    assert.equal(element.textContent, '4');
  });

  it('reflects its variant and size for the CSS', async () => {
    element = await fixture('grantcodes-badge', { variant: 'danger', size: 'sm' });
    assert.equal(element.getAttribute('variant'), 'danger');
    assert.equal(element.getAttribute('size'), 'sm');
  });
});
