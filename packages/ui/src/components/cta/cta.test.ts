import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesCta } from './cta.component.js';
import './cta.js';

function mount(attributes: Record<string, string>, text = '') {
  const element = document.createElement('grantcodes-cta') as GrantCodesCta;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  element.textContent = text;
  document.body.append(element);
  return element;
}

describe('grantcodes-cta', () => {
  let element: GrantCodesCta;

  afterEach(() => cleanup(element));

  it('renders the heading, the text child and button links from JSON actions', () => {
    element = mount(
      {
        heading: 'Ready?',
        actions: JSON.stringify([
          { label: 'Sign up', href: '/signup' },
          { label: 'Contact', href: '/contact' },
        ]),
      },
      'Try it free.',
    );

    assert.equal(element.querySelector('h2')?.textContent, 'Ready?');
    assert.equal(element.querySelector('.lead')?.textContent, 'Try it free.');
    const buttons = element.querySelectorAll('grantcodes-button');
    assert.deepEqual(
      [...buttons].map((button) => [button.getAttribute('href'), button.getAttribute('variant')]),
      [
        ['/signup', 'solid'],
        ['/contact', 'ghost'],
      ],
    );
    assert.equal(buttons[0].querySelector('a')?.textContent?.trim(), 'Sign up');
  });

  it('escapes text and drops script URLs', () => {
    element = mount({
      heading: '<img src=x onerror=alert(1)>',
      actions: JSON.stringify([{ label: '<b>Go</b>', href: 'javascript:alert(1)' }]),
    });

    assert.equal(element.querySelector('h2 img'), null);
    assert.equal(element.querySelector('h2')?.textContent, '<img src=x onerror=alert(1)>');
    assert.equal(element.querySelector('grantcodes-button')?.getAttribute('href'), '#');
    assert.equal(element.querySelector('grantcodes-button b'), null);
  });

  it('keeps its buttons rendered when it re-renders (Elena issue #7)', async () => {
    element = mount({ heading: 'Ready?', actions: JSON.stringify([{ label: 'Sign up', href: '/signup' }]) });
    element.heading = 'Still ready?';
    element.center = true;
    await element.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 0));
    const button = element.querySelector('grantcodes-button');
    assert.ok(button?.hasAttribute('hydrated'));
    assert.equal(button?.querySelector('a')?.textContent?.trim(), 'Sign up');
  });

  it('renders no actions row without actions', () => {
    element = mount({ heading: 'Hello' });
    assert.equal(element.querySelector('.actions'), null);
    assert.equal(element.querySelector('.lead'), null);
  });
});
