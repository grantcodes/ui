import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import './blob.js';

describe('grantcodes-blob', () => {
  let element: HTMLElement;

  afterEach(() => cleanup(element));

  it('writes the same mask for the same seed', async () => {
    element = await fixture('grantcodes-blob', { seed: 7 });
    const first = element.style.getPropertyValue('--_blob-mask');
    cleanup(element);
    element = await fixture('grantcodes-blob', { seed: 7 });
    assert.ok(first.startsWith('url("data:image/svg+xml'));
    assert.equal(element.style.getPropertyValue('--_blob-mask'), first);
  });
});
