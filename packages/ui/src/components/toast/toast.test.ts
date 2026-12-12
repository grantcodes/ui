import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import type { GrantCodesToast } from './toast.component.js';
import './toast.js';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('grantcodes-toast', () => {
  let element: GrantCodesToast;

  afterEach(() => cleanup(element));

  it('renders its heading and text, and announces them after its live region exists', async () => {
    element = await fixture<GrantCodesToast>('grantcodes-toast', { heading: 'Saved', text: 'All done.', duration: 0 });
    assert.equal(element.querySelector('.heading')?.textContent, 'Saved');
    assert.equal(element.querySelector('.message')?.textContent, 'All done.');
    const region = element.querySelector('.announce') as HTMLElement;
    assert.equal(region.getAttribute('role'), 'status');
    assert.equal(region.textContent, '');
    await wait(150);
    assert.equal(element.querySelector('.announce')?.textContent, 'Saved All done.');
  });

  it('uses an alert for danger and drops the close button when not dismissible', async () => {
    element = await fixture<GrantCodesToast>('grantcodes-toast', { variant: 'danger', dismissible: false, duration: 0 });
    assert.equal(element.querySelector('.announce')?.getAttribute('role'), 'alert');
    assert.equal(element.querySelector('.close'), null);
  });

  it('removes itself and fires dismiss', async () => {
    element = await fixture<GrantCodesToast>('grantcodes-toast', { duration: 0 });
    let dismissed = 0;
    element.addEventListener('dismiss', () => dismissed++);
    await element.dismiss();
    assert.equal(dismissed, 1);
    assert.equal(element.isConnected, false);
  });

  it('dismisses itself after its duration', async () => {
    element = await fixture<GrantCodesToast>('grantcodes-toast', { duration: 20 });
    await wait(80);
    assert.equal(element.isConnected, false);
  });
});
