import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import type { GrantCodesButtonGroup } from './button-group.component.js';
import './button-group.js';

// happy-dom has no ElementInternals: the group role is checked in button-group.stories.ts.
describe('grantcodes-button-group', () => {
  let element: GrantCodesButtonGroup;

  afterEach(() => cleanup(element));

  it('is joined and horizontal by default', async () => {
    element = await fixture<GrantCodesButtonGroup>('grantcodes-button-group');
    assert.equal(element.getAttribute('variant'), 'joined');
    assert.equal(element.getAttribute('orientation'), 'horizontal');
  });

  it('reflects spaced and vertical for the CSS', async () => {
    element = await fixture<GrantCodesButtonGroup>('grantcodes-button-group', {
      variant: 'spaced',
      orientation: 'vertical',
    });
    assert.equal(element.getAttribute('variant'), 'spaced');
    assert.equal(element.getAttribute('orientation'), 'vertical');
  });
});
