import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesAvatar } from './avatar.component.js';
import './avatar.js';

function mount(attributes: Record<string, string> = {}) {
  const element = document.createElement('grantcodes-avatar') as GrantCodesAvatar;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  document.body.append(element);
  return element;
}

describe('grantcodes-avatar', () => {
  let element: GrantCodesAvatar;

  afterEach(() => cleanup(element));

  it('shows the first letters of the first two words of the name', () => {
    element = mount({ name: 'Ada King Lovelace' });
    assert.equal(element.querySelector('.initials')?.textContent, 'AK');
    assert.equal(element.querySelector('.image'), null);
  });

  it('skips emoji words and keeps whole graphemes', () => {
    element = mount({ name: '🎉 Émile Zola' });
    assert.equal(element.shownInitials, 'ÉZ');
  });

  it('prefers explicit initials', () => {
    element = mount({ name: 'Ada Lovelace', initials: 'AL2' });
    assert.equal(element.querySelector('.initials')?.textContent, 'AL2');
  });

  it('layers the image over the initials and keeps the src inside the url() string', () => {
    element = mount({ name: 'Ada', src: '/a"b.jpg' });
    const image = element.querySelector<HTMLElement>('.image');
    assert.ok(element.querySelector('.initials'));
    assert.match(image?.getAttribute('style') ?? '', /url\("\/a\\22 b\.jpg"\)/);
  });

  it('reflects the size for its CSS', () => {
    element = mount({ size: 'large' });
    assert.equal(element.getAttribute('size'), 'large');
  });
});
