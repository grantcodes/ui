import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import './pagination.js';

// happy-dom has no ElementInternals: the navigation landmark is checked in pagination.stories.ts.
describe('grantcodes-pagination', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('leaves its links alone', () => {
    element = document.createElement('grantcodes-pagination');
    element.innerHTML =
      '<grantcodes-button slot="previous"><a href="/page/1" rel="prev">Previous</a></grantcodes-button><grantcodes-button slot="next"><a href="/page/3" rel="next">Next</a></grantcodes-button>';
    const links = [...element.querySelectorAll('a')];
    document.body.append(element);
    assert.deepEqual([...element.querySelectorAll('a')], links);
  });
});
