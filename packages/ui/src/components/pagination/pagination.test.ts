import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesPagination } from './pagination.component.js';
import './pagination.js';

function mount(attributes: Record<string, string> = {}) {
  const element = document.createElement('grantcodes-pagination') as GrantCodesPagination;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  document.body.append(element);
  return element;
}

describe('grantcodes-pagination', () => {
  let element: GrantCodesPagination;

  afterEach(() => cleanup(element));

  it('links to the previous and next pages it has', () => {
    element = mount({ previous: '/page/1', next: '/page/3' });
    const buttons = [...element.querySelectorAll('grantcodes-button')];
    assert.deepEqual(
      buttons.map((button) => [button.className, button.querySelector('a')?.getAttribute('href')]),
      [
        ['previous', '/page/1'],
        ['next', '/page/3'],
      ],
    );
  });

  it('leaves out a missing link', () => {
    element = mount({ next: '/page/2' });
    assert.equal(element.querySelectorAll('grantcodes-button').length, 1);
    assert.equal(element.querySelector('.previous'), null);
  });
});
