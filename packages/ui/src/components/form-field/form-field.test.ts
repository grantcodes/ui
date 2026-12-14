import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import './form-field.js';

const mutations = () => new Promise((resolve) => setTimeout(resolve, 0));

function mount(markup: string) {
  const container = document.createElement('div');
  container.append(document.createRange().createContextualFragment(markup));
  document.body.append(container);
  return container;
}

describe('grantcodes-form-field', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('links the label to the control', () => {
    container = mount(`
      <grantcodes-form-field><label>Email</label><input type="email" /></grantcodes-form-field>
    `);
    const input = container.querySelector('input')!;
    assert.ok(input.id);
    assert.equal(container.querySelector('label')?.htmlFor, input.id);
  });

  it('leaves a consumer id and a wrapping label alone', () => {
    container = mount(`
      <grantcodes-form-field><label>Remember me <input id="remember" type="checkbox" /></label></grantcodes-form-field>
    `);
    assert.equal(container.querySelector('input')?.id, 'remember');
    assert.equal(container.querySelector('label')?.hasAttribute('for'), false);
  });

  it('describes the control with help text', () => {
    container = mount(`
      <grantcodes-form-field>
        <label>Email</label><input />
        <p slot="help">Only for receipts.</p>
      </grantcodes-form-field>
    `);
    const input = container.querySelector('input')!;
    const help = container.querySelector('[slot="help"]')!;
    assert.equal(help.id, `${input.id}-help`);
    assert.equal(input.getAttribute('aria-describedby'), help.id);
    assert.equal(input.hasAttribute('aria-invalid'), false);
  });

  it('marks the control invalid and describes it with the error first', () => {
    container = mount(`
      <grantcodes-form-field>
        <label>Email</label><input aria-describedby="hint" />
        <p slot="help">Only for receipts.</p>
        <p slot="error">Enter a valid email.</p>
      </grantcodes-form-field>
    `);
    const input = container.querySelector('input')!;
    assert.equal(input.getAttribute('aria-invalid'), 'true');
    assert.equal(
      input.getAttribute('aria-describedby'),
      `${input.id}-error hint ${input.id}-help`,
    );
  });

  it('follows an error added and removed later', async () => {
    container = mount(`<grantcodes-form-field><label>Name</label><input /></grantcodes-form-field>`);
    const field = container.querySelector('grantcodes-form-field')!;
    const input = container.querySelector('input')!;

    const error = document.createElement('p');
    error.slot = 'error';
    error.textContent = 'Required.';
    field.append(error);
    await mutations();
    assert.equal(input.getAttribute('aria-invalid'), 'true');
    assert.equal(input.getAttribute('aria-describedby'), error.id);

    error.textContent = '';
    await mutations();
    assert.equal(input.hasAttribute('aria-invalid'), false);
    assert.equal(input.hasAttribute('aria-describedby'), false);

    error.remove();
    await mutations();
    assert.equal(input.hasAttribute('aria-describedby'), false);
  });

  it('describes a fieldset with the group help and error, and leaves options to their own fields', () => {
    container = mount(`
      <grantcodes-form-field>
        <fieldset>
          <legend>Contact preference</legend>
          <grantcodes-form-field><input type="radio" name="c" value="email" /><label>Email</label></grantcodes-form-field>
          <grantcodes-form-field><input type="radio" name="c" value="phone" /><label>Phone</label></grantcodes-form-field>
        </fieldset>
        <p slot="error">Choose one option.</p>
      </grantcodes-form-field>
    `);
    const fieldset = container.querySelector('fieldset')!;
    const error = container.querySelector('[slot="error"]')!;
    assert.equal(fieldset.getAttribute('aria-describedby'), error.id);
    assert.equal(fieldset.hasAttribute('aria-invalid'), false);

    for (const field of container.querySelectorAll('fieldset > grantcodes-form-field')) {
      const radio = field.querySelector('input')!;
      assert.equal(field.querySelector('label')?.htmlFor, radio.id);
      assert.equal(radio.hasAttribute('aria-describedby'), false);
    }
  });
});
