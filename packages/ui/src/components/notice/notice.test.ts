import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import './notice.js';

describe('grantcodes-notice', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('keeps its content and reflects its variant', () => {
    container = document.createElement('div');
    container.append(
      document.createRange().createContextualFragment('<grantcodes-notice variant="danger"><h2>Error</h2><p>Failed.</p></grantcodes-notice>'),
    );
    document.body.append(container);
    const notice = container.querySelector('grantcodes-notice') as HTMLElement;
    assert.equal(notice.shadowRoot, null);
    assert.equal(notice.getAttribute('variant'), 'danger');
    assert.equal(notice.querySelector('h2')?.textContent, 'Error');
  });

  it('removes itself and fires dismiss when its dismiss button is clicked', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment('<grantcodes-notice><p>Hi</p><button slot="dismiss">×</button></grantcodes-notice>'),
    );
    document.body.append(container);
    const notice = container.querySelector('grantcodes-notice') as HTMLElement;
    let dismissed = 0;
    notice.addEventListener('dismiss', () => dismissed++);
    (notice.querySelector('[slot="dismiss"]') as HTMLButtonElement).click();
    assert.equal(dismissed, 1);
    assert.equal(notice.isConnected, false);
  });
});
