import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import type { GrantCodesScrollFade } from './scroll-fade.component.js';
import './scroll-fade.js';

describe('grantcodes-scroll-fade', () => {
  let element: GrantCodesScrollFade;

  afterEach(() => cleanup(element));

  it('leaves the consumer children untouched', async () => {
    element = document.createElement('grantcodes-scroll-fade') as GrantCodesScrollFade;
    element.innerHTML = '<ul><li>One</li><li>Two</li></ul>';
    const list = element.firstElementChild;
    document.body.append(element);
    await element.updateComplete;
    assert.equal(element.shadowRoot, null);
    assert.equal(element.children.length, 1);
    assert.equal(element.firstElementChild, list);
    assert.equal(list?.children.length, 2);
  });

  it('reflects axis for the CSS', async () => {
    element = await fixture<GrantCodesScrollFade>('grantcodes-scroll-fade', { axis: 'x' });
    assert.equal(element.getAttribute('axis'), 'x');
  });
});
