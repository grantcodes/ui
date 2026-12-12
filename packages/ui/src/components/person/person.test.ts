import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesPerson } from './person.component.js';
import './person.js';

function mount(attributes: Record<string, string> = {}) {
  const element = document.createElement('grantcodes-person') as GrantCodesPerson;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  document.body.append(element);
  return element;
}

describe('grantcodes-person', () => {
  let element: GrantCodesPerson;

  afterEach(() => cleanup(element));

  it('renders the avatar, name, job, company and description', () => {
    element = mount({ name: 'Ada Lovelace', job: 'Analyst', company: 'Engines', description: 'First programmer', avatar: '/ada.jpg' });
    assert.equal(element.querySelector('grantcodes-avatar')?.getAttribute('src'), '/ada.jpg');
    assert.equal(element.querySelector('.name')?.textContent, 'Ada Lovelace');
    assert.equal(element.querySelector('.details')?.textContent, 'Analyst, Engines');
    assert.equal(element.querySelector('.description')?.textContent, 'First programmer');
  });

  it('omits details and description when they are empty', () => {
    element = mount({ name: 'Ada' });
    assert.equal(element.querySelector('.details'), null);
    assert.equal(element.querySelector('.description'), null);
  });
});
