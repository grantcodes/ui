import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './accordion.js';

describe('grantcodes-accordion', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('leaves its native details in place', async () => {
    element = document.createElement('grantcodes-accordion');
    const details = document.createElement('details');
    details.append(document.createElement('summary'));
    element.append(details);
    document.body.append(element);

    assert.equal(element.shadowRoot, null);
    assert.equal(element.firstElementChild, details);
  });
});
