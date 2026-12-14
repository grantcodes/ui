import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import type { GrantCodesFooter } from './footer.component.js';
import './footer.js';

describe('grantcodes-footer', () => {
  let element: GrantCodesFooter;

  afterEach(() => cleanup(element));

  it('has up to 3 columns by default and reflects columns for the CSS', async () => {
    element = await fixture<GrantCodesFooter>('grantcodes-footer');
    assert.equal(element.shadowRoot, null);
    assert.equal(element.columns, 3);
    element.columns = 4;
    await element.updateComplete;
    assert.equal(element.getAttribute('columns'), '4');
  });
});
