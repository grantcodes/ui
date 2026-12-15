import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';
import './test-utils/index.js';

const defined = (tag: string) =>
  Promise.race([
    customElements.whenDefined(tag),
    new Promise((_, reject) => setTimeout(() => reject(new Error(`<${tag}> was not loaded`)), 2000)),
  ]);

describe('autoload', () => {
  it('registers tags already in the page and tags added later', async () => {
    document.body.innerHTML = '<grantcodes-badge>New</grantcodes-badge>';
    await import('./autoload.js');
    await defined('grantcodes-badge');

    const section = document.createElement('section');
    section.innerHTML = '<grantcodes-card><p>Body</p></grantcodes-card>';
    document.body.append(section);
    await defined('grantcodes-card');
    assert.equal(customElements.get('grantcodes-dialog'), undefined, 'loaded a tag the page does not use');
  });
});
