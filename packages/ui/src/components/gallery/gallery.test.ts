import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesGallery } from './gallery.js';
import './gallery.js';

function mount(html: string) {
  const container = document.createElement('div');
  container.append(document.createRange().createContextualFragment(html));
  document.body.append(container);
  return { container, gallery: container.querySelector('grantcodes-gallery') as GrantCodesGallery };
}

describe('grantcodes-gallery', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('leaves its figures in light DOM and only makes the filmstrip focusable', async () => {
    const mounted = mount('<grantcodes-gallery><figure><img src="a.jpg" alt="A" /></figure></grantcodes-gallery>');
    container = mounted.container;
    assert.equal(mounted.gallery.shadowRoot, null);
    assert.equal(mounted.gallery.querySelector('figure img')?.getAttribute('alt'), 'A');
    assert.equal(mounted.gallery.hasAttribute('tabindex'), false);

    mounted.gallery.variant = 'filmstrip';
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(mounted.gallery.getAttribute('tabindex'), '0');
  });

  it('follows the link when there is no lightbox', () => {
    const mounted = mount('<grantcodes-gallery><figure><a href="full.jpg"><img src="a.jpg" alt="A" /></a></figure></grantcodes-gallery>');
    container = mounted.container;
    const click = new window.MouseEvent('click', { bubbles: true, cancelable: true });
    mounted.gallery.querySelector('img')?.dispatchEvent(click);
    assert.equal(click.defaultPrevented, false);
  });
});
