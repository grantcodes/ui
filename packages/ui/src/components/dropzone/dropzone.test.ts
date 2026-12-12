import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import './dropzone.js';

describe('grantcodes-dropzone', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('leaves its file input in light DOM and reflects fullscreen', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment('<grantcodes-dropzone fullscreen><input type="file"><p>Drop</p></grantcodes-dropzone>'),
    );
    document.body.append(container);
    const zone = container.querySelector('grantcodes-dropzone') as HTMLElement;
    assert.equal(zone.shadowRoot, null);
    assert.ok(zone.hasAttribute('fullscreen'));
    assert.equal(zone.querySelector(':scope > input')?.getAttribute('type'), 'file');
  });
});
