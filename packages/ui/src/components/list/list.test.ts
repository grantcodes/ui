import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import { GrantCodesListItem } from './list.js';

describe('List Item Component', () => {
  let element: any;

  afterEach(() => {
    cleanup(element);
  });

  it('renders the title without a link by default', async () => {
    element = await fixture('grantcodes-list-item');
    assert.strictEqual(element.shadowRoot.querySelector('a'), null);
  });

  it('wraps the title in a row link when href is set', async () => {
    element = await fixture('grantcodes-list-item', { href: '/feeds' });
    const link = element.shadowRoot.querySelector('a');

    assert.strictEqual(link.getAttribute('href'), '/feeds');
    assert.ok(link.querySelector('slot:not([name])'), 'Title slot should be inside the link');
    assert.strictEqual(link.hasAttribute('aria-current'), false);
  });

  it('marks the link as the current page', async () => {
    element = await fixture('grantcodes-list-item', { href: '/feeds', current: true });
    const link = element.shadowRoot.querySelector('a');

    assert.strictEqual(link.getAttribute('aria-current'), 'page');
  });

  it('passes target and rel to the row link', async () => {
    element = await fixture('grantcodes-list-item', {
      href: 'https://example.com',
      target: '_blank',
      rel: 'noopener',
    });
    const link = element.shadowRoot.querySelector('a');

    assert.strictEqual(link.getAttribute('target'), '_blank');
    assert.strictEqual(link.getAttribute('rel'), 'noopener');
  });

  it('delegates focus to the row link', () => {
    // happy-dom ignores delegatesFocus; the Navigation story play test covers it in Chromium.
    assert.strictEqual(GrantCodesListItem.shadowRootOptions.delegatesFocus, true);
  });
});
