import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './breadcrumb.js';

// happy-dom has no ElementInternals: the navigation landmark is checked in breadcrumb.stories.ts.
describe('grantcodes-breadcrumb', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('leaves its list alone', async () => {
    element = document.createElement('grantcodes-breadcrumb');
    const list = document.createElement('ol');
    list.append(document.createElement('li'));
    element.append(list);
    document.body.append(element);
    assert.equal(element.shadowRoot, null);
    assert.equal(element.firstElementChild, list);
  });
});
