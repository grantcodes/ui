import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';
import './test-utils/index.js';
import { loaders } from './lib/component-loaders.js';
import './main.js';

describe('@grantcodes/ui barrel', () => {
  it('registers every tag', () => {
    const missing = Object.keys(loaders).filter((tag) => !customElements.get(tag));
    assert.deepEqual(missing, []);
  });
});
