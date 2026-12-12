import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './loading.js';

// happy-dom has no ElementInternals: the status role and label are checked in loading.stories.ts.
describe('grantcodes-loading', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('keeps its status text in light DOM and adds no role attribute', async () => {
    element = await fixture('grantcodes-loading', { textContent: 'Saving' });
    assert.equal(element.shadowRoot, null);
    assert.equal(element.textContent, 'Saving');
    assert.equal(element.hasAttribute('role'), false);
  });
});
