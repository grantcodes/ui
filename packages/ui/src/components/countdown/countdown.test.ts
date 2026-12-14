import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesCountdown } from './countdown.component.js';
import './countdown.js';

function mount(attributes: Record<string, string>) {
  const element = document.createElement('grantcodes-countdown') as GrantCodesCountdown;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  document.body.append(element);
  return element;
}

describe('grantcodes-countdown', () => {
  let element: GrantCodesCountdown;

  afterEach(() => cleanup(element));

  it('renders all units with labels, defaulting missing ones to English', () => {
    element = mount({
      target: '2050-01-01T00:00:00Z',
      seconds: '',
      labels: JSON.stringify({ days: 'días', hours: 'horas' }),
    });
    const labels = [...element.querySelectorAll('.label')].map((label) => label.textContent);
    assert.deepEqual(labels, ['días', 'horas', 'minutes', 'seconds']);
    assert.match(element.querySelector('.value')?.textContent ?? '', /^\d+$/);
  });

  it('leaves seconds out by default', () => {
    element = mount({ target: '2050-01-01T00:00:00Z' });
    assert.equal(element.querySelectorAll('.unit').length, 3);
  });

  it('shows the ended message once the target has passed', () => {
    element = mount({ target: '2020-01-01T00:00:00Z', ended: 'Over' });
    assert.equal(element.querySelector('.ended')?.textContent, 'Over');
    assert.equal(element.querySelector('.unit'), null);
  });

  it('renders nothing without a target', () => {
    element = mount({});
    assert.equal(element.children.length, 0);
  });
});
