import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesButton } from './button.component.js';
import './button.js';

describe('grantcodes-button', () => {
  let element: GrantCodesButton;

  afterEach(() => cleanup(element));

  it('leaves the native control you write untouched and reflects its styling props', () => {
    element = document.createElement('grantcodes-button') as GrantCodesButton;
    element.innerHTML = '<button type="submit" form="f" aria-describedby="hint">Save</button>';
    element.variant = 'outline';
    element.size = 'sm';
    document.body.append(element);

    const button = element.querySelector('button');
    assert.equal(element.shadowRoot, null);
    assert.equal(element.children.length, 1);
    assert.equal(button?.getAttribute('form'), 'f');
    assert.equal(button?.getAttribute('aria-describedby'), 'hint');
    assert.equal(button?.textContent, 'Save');
    assert.equal(element.getAttribute('variant'), 'outline');
    assert.equal(element.getAttribute('size'), 'sm');
  });
});
