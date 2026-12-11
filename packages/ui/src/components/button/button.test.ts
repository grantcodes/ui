import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, click, fixture } from '../../test-utils/index.js';
import { GrantCodesButton } from './button.component.js';
import './button.js';

describe('Button Component', () => {
  let element: any;

  afterEach(() => {
    cleanup(element);
  });

  it('should render with default properties', async () => {
    element = await fixture('grantcodes-button');
    assert.ok(element, 'Element should be created');
    assert.ok(element.shadowRoot, 'Element should have shadow root');
  });

  it('should render button element by default', async () => {
    element = await fixture('grantcodes-button');
    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Button element should exist');
  });

  it('should render link when href is provided', async () => {
    element = await fixture('grantcodes-button', {
      href: 'https://example.com',
    });
    await element.updateComplete;

    const link = element.shadowRoot.querySelector('a');
    assert.ok(link, 'Link element should exist');
    const href = link.getAttribute('href');
    assert.ok(href, 'Link should have href attribute');
    assert.ok(
      href.includes('example.com') || href === 'https://example.com',
      'Link href should contain example.com',
    );
  });

  it('forwards target and rel to the link', async () => {
    element = await fixture('grantcodes-button', { href: '/post', target: 'frame', rel: 'external' });
    const link = element.shadowRoot.querySelector('a');
    assert.strictEqual(link.getAttribute('target'), 'frame');
    assert.strictEqual(link.getAttribute('rel'), 'external');

    element.target = '';
    element.rel = '';
    await element.updateComplete;
    assert.strictEqual(link.hasAttribute('target'), false);
    assert.strictEqual(link.hasAttribute('rel'), false);
  });

  it('defaults rel to noopener noreferrer for a new-tab link', async () => {
    element = await fixture('grantcodes-button', { href: '/post', target: '_blank' });
    assert.strictEqual(
      element.shadowRoot.querySelector('a').getAttribute('rel'),
      'noopener noreferrer',
    );
  });

  it('does not forward target or rel to the button', async () => {
    element = await fixture('grantcodes-button', { target: '_blank', rel: 'external' });
    const button = element.shadowRoot.querySelector('button');
    assert.strictEqual(button.hasAttribute('target'), false);
    assert.strictEqual(button.hasAttribute('rel'), false);
  });

  it('is not round by default and reflects round to the host attribute', async () => {
    element = await fixture('grantcodes-button');
    assert.strictEqual(element.round, false);
    assert.ok(!element.hasAttribute('round'));

    element.round = true;
    await element.updateComplete;
    assert.ok(element.hasAttribute('round'));
  });

  it('should be disabled when disabled property is set', async () => {
    element = await fixture('grantcodes-button', {
      disabled: true,
    });

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button.disabled, 'Button should be disabled');
    assert.ok(button.hasAttribute('disabled'), 'Button should have disabled attribute');
  });

  it('should emit click event when clicked', async () => {
    element = await fixture('grantcodes-button');
    const button = element.shadowRoot.querySelector('button');

    let clicked = false;
    element.addEventListener('click', () => {
      clicked = true;
    });

    click(button);
    assert.ok(clicked, 'Click event should have fired');
  });

  it('should not emit click event when disabled', async () => {
    element = await fixture('grantcodes-button', {
      disabled: true,
    });
    const button = element.shadowRoot.querySelector('button');

    let clicked = false;
    element.addEventListener('click', () => {
      clicked = true;
    });

    click(button);
    assert.ok(!clicked, 'Click event should not fire when disabled');
  });

  it('delegates focus to the native control', () => {
    // happy-dom ignores delegatesFocus; focus behaviour is covered by the Button, AsLink and Disabled story play tests in Chromium.
    assert.strictEqual(GrantCodesButton.shadowRootOptions.delegatesFocus, true);
  });

  it('should support different button types', async () => {
    const types = ['button', 'submit', 'reset'];

    for (const type of types) {
      const testElement: any = await fixture('grantcodes-button', { type });
      // Internal button is always type="button" — form behavior is handled
      // by the host element via FACE (requestSubmit/reset on ElementInternals)
      const button = testElement.shadowRoot.querySelector('button');
      assert.strictEqual(button.type, 'button', `Internal button should always be type="button"`);
      assert.strictEqual(testElement.type, type, `Host type property should be ${type}`);
      cleanup(testElement);
    }
  });

  it('should render slotted content', async () => {
    element = await fixture('grantcodes-button');
    element.textContent = 'Click me';

    await element.updateComplete;

    const slot = element.shadowRoot.querySelector('slot:not([name])');
    assert.ok(slot, 'Slot should exist');
  });

  for (const href of ['', '/next']) {
    it(`forwards host ARIA state to the ${href ? 'link' : 'button'}`, async () => {
      element = await fixture('grantcodes-button', { href });
      const control = () => element.shadowRoot.querySelector(href ? 'a' : 'button');

      element.setAttribute('aria-expanded', 'true');
      await element.updateComplete;
      assert.strictEqual(control().getAttribute('aria-expanded'), 'true');

      element.setAttribute('aria-expanded', 'false');
      await element.updateComplete;
      assert.strictEqual(control().getAttribute('aria-expanded'), 'false');

      element.removeAttribute('aria-expanded');
      await element.updateComplete;
      assert.strictEqual(control().hasAttribute('aria-expanded'), false);
    });
  }

  it('keeps ARIA state set on the control directly when the host has none', async () => {
    element = await fixture('grantcodes-button');
    const button = element.shadowRoot.querySelector('button');
    button.setAttribute('aria-expanded', 'true');
    element.size = 'lg';
    await element.updateComplete;
    assert.strictEqual(button.getAttribute('aria-expanded'), 'true');
  });
});

describe('Form Context', () => {
  let element: any;
  let form: any;

  afterEach(() => {
    cleanup(element);
    cleanup(form);
  });

  it('should render button inside a form element', async () => {
    form = document.createElement('form');
    document.body.appendChild(form);

    element = document.createElement('grantcodes-button');
    form.appendChild(element);
    await element.updateComplete;

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Button should exist in shadow DOM when inside form');
    const link = element.shadowRoot.querySelector('a');
    assert.strictEqual(link, null, 'Should not render a link when inside form');
  });

  it("should use type='button' as default on internal button", async () => {
    element = await fixture('grantcodes-button');

    const button = element.shadowRoot.querySelector('button');
    assert.strictEqual(button.type, 'button', "Default type should be 'button'");
  });

  it("should keep internal button as type='button' when host type is submit", async () => {
    element = await fixture('grantcodes-button', { type: 'submit' });

    const button = element.shadowRoot.querySelector('button');
    // Internal button is always type="button" — FACE handles submit via requestSubmit()
    assert.strictEqual(button.type, 'button', "Internal button should be type='button'");
    assert.strictEqual(element.type, 'submit', "Host type property should be 'submit'");
  });

  it("should keep internal button as type='button' when host type is reset", async () => {
    element = await fixture('grantcodes-button', { type: 'reset' });

    const button = element.shadowRoot.querySelector('button');
    // Internal button is always type="button" — FACE handles reset via form.reset()
    assert.strictEqual(button.type, 'button', "Internal button should be type='button'");
    assert.strictEqual(element.type, 'reset', "Host type property should be 'reset'");
  });

  it('should not expose a disabled link as navigable', async () => {
    element = await fixture('grantcodes-button', { href: 'https://example.com', disabled: true });

    const link = element.shadowRoot.querySelector('a');
    assert.strictEqual(link.hasAttribute('href'), false, 'A disabled link must not navigate');
    assert.strictEqual(link.getAttribute('aria-disabled'), 'true');
  });

  it('should reflect disabled property on internal button', async () => {
    element = await fixture('grantcodes-button', { disabled: true });

    const button = element.shadowRoot.querySelector('button');
    assert.strictEqual(button.disabled, true, 'Internal button should be disabled');
    assert.ok(button.hasAttribute('disabled'), 'Internal button should have disabled attribute');
  });

  it('should render as link not button when href is set', async () => {
    element = await fixture('grantcodes-button', {
      href: 'https://example.com',
    });
    await element.updateComplete;

    const button = element.shadowRoot.querySelector('button');
    const link = element.shadowRoot.querySelector('a');
    assert.strictEqual(button, null, 'Should not render a button when href is set');
    assert.ok(link, 'Should render a link when href is set');
    const href = link.getAttribute('href');
    assert.ok(
      href === 'https://example.com' || href.includes('example.com'),
      'Link href should contain example.com',
    );
  });
});

describe('FACE Infrastructure', () => {
  let element: any;

  afterEach(() => {
    cleanup(element);
  });

  it('should declare formAssociated as true', () => {
    assert.strictEqual(
      GrantCodesButton.formAssociated,
      true,
      'GrantCodesButton.formAssociated should be true',
    );
  });

  it('should have internals property after construction', async () => {
    element = await fixture('grantcodes-button');
    // internals may be null in happy-dom (attachInternals throws), but the
    // property must exist — it was assigned in the constructor's try/catch.
    assert.ok('internals' in element, 'Element should have internals property');
    // In happy-dom: element.internals === null (expected — DOM shim limitation)
    // In real browser: element.internals instanceof ElementInternals
  });

  it('should reflect form attribute when set as property', async () => {
    element = await fixture('grantcodes-button', {
      form: 'myForm',
    });
    await element.updateComplete;

    assert.strictEqual(
      element.getAttribute('form'),
      'myForm',
      "form attribute should reflect property value 'myForm'",
    );
    assert.strictEqual(element.form, 'myForm', "element.form property should be 'myForm'");
  });

  it('should not have form attribute by default', async () => {
    element = await fixture('grantcodes-button');
    await element.updateComplete;

    const formAttr = element.getAttribute('form');
    assert.ok(
      formAttr === null || formAttr === '',
      'form attribute should be null or empty by default',
    );
  });

  it("should use type='button' on internal button after FACE changes", async () => {
    element = await fixture('grantcodes-button', { type: 'submit' });

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Internal button should exist');
    assert.strictEqual(
      button.type,
      'button',
      "Internal button should be type='button' — FACE handles submit via requestSubmit()",
    );
  });

  it('should still render as link not button when href is set', async () => {
    element = await fixture('grantcodes-button', {
      href: 'https://example.com',
    });
    await element.updateComplete;

    const button = element.shadowRoot.querySelector('button');
    const link = element.shadowRoot.querySelector('a');
    assert.strictEqual(button, null, 'Should not render a button when href is set');
    assert.ok(link, 'Should render a link when href is set');
  });

  it('should enable the internal button again after its own disabled attribute is removed', async () => {
    element = await fixture('grantcodes-button');
    // Browsers call formDisabledCallback synchronously when the host's own disabled attribute is
    // reflected, inside Lit's update and after render; the DOM shim never calls it.
    for (const method of ['setAttribute', 'removeAttribute'] as const) {
      const original = element[method].bind(element);
      element[method] = (name: string, ...rest: string[]) => {
        original(name, ...rest);
        if (name === 'disabled') element.formDisabledCallback(element.hasAttribute('disabled'));
      };
    }
    element.disabled = true;
    await element.updateComplete;
    element.disabled = false;
    await new Promise(resolve => setTimeout(resolve));
    await element.updateComplete;

    const button = element.shadowRoot.querySelector('button');
    assert.strictEqual(button.disabled, false, 'Internal button should be enabled again');
  });

  it('should have disabled attribute on internal button when disabled', async () => {
    element = await fixture('grantcodes-button', {
      disabled: true,
    });

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Internal button should exist');
    assert.strictEqual(
      button.disabled,
      true,
      'Internal button should be disabled when element.disabled is true',
    );
    assert.ok(button.hasAttribute('disabled'), 'Internal button should have disabled attribute');
  });

  it('should not throw when clicking internal button while disabled', async () => {
    element = await fixture('grantcodes-button', {
      disabled: true,
      type: 'submit',
    });
    await element.updateComplete;

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Internal button should exist');

    // _handleFormClick should early-return when this.disabled is true.
    // Verify clicking does not throw (no internals.form access attempted).
    let threw = false;
    try {
      button.click();
    } catch {
      threw = true;
    }
    assert.strictEqual(threw, false, 'Clicking disabled button should not throw');
  });

  it('should submit its name and value only with the submission it starts', async () => {
    element = await fixture('grantcodes-button', { type: 'submit', name: 'action', value: 'delete' });
    // happy-dom has no ElementInternals, so the form-association surface is stubbed.
    const values: (string | null)[] = [];
    let valueAtSubmit: string | null | undefined;
    element.internals = {
      form: { requestSubmit: () => (valueAtSubmit = values.at(-1)) },
      setFormValue: (value: string | null) => values.push(value),
    };
    await element.updateComplete;
    assert.deepStrictEqual(values, [], 'Not part of the form data until it submits');

    element.shadowRoot.querySelector('button').click();

    assert.strictEqual(valueAtSubmit, 'delete', 'Its value is in the submission it starts');
    assert.strictEqual(values.at(-1), null, 'Other submissions do not include it');
  });

  it("should keep internal button as type='button' when host type is reset", async () => {
    element = await fixture('grantcodes-button', { type: 'reset' });

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Internal button should exist');
    assert.strictEqual(
      button.type,
      'button',
      "Internal button should be type='button' — FACE handles reset via form.reset()",
    );
  });

  it("should have type='button' as default on internal button", async () => {
    element = await fixture('grantcodes-button');

    const button = element.shadowRoot.querySelector('button');
    assert.ok(button, 'Internal button should exist');
    assert.strictEqual(button.type, 'button', "Default internal button type should be 'button'");
  });

  describe('content slots', () => {
    for (const href of ['', '/next']) {
      it(`assigns arbitrary start and end content in ${href ? 'link' : 'button'} mode`, async () => {
        element = await fixture('grantcodes-button', { href });
        const start = document.createElement('span');
        start.slot = 'start';
        start.textContent = 'New';
        const end = document.createElement('span');
        end.slot = 'end';
        end.textContent = '3';
        const label = document.createTextNode('Messages');
        element.append(end, label, start);
        await element.updateComplete;

        const slots = element.shadowRoot.querySelectorAll('slot');
        assert.deepEqual(
          Array.from(slots, (slot: HTMLSlotElement) => slot.name),
          ['start', '', 'end'],
        );
        assert.deepEqual(slots[0].assignedNodes(), [start]);
        assert.deepEqual(slots[1].assignedNodes(), [label]);
        assert.deepEqual(slots[2].assignedNodes(), [end]);
      });
    }

    it('keeps a standalone icon in the default slot without layout attributes', async () => {
      element = await fixture('grantcodes-button');
      const icon = document.createElement('grantcodes-icon');
      element.append(icon);
      await element.updateComplete;
      const slot = element.shadowRoot.querySelector('slot:not([name])');
      assert.deepEqual(slot.assignedElements(), [icon]);
      for (const name of ['icon-only', 'icon-start', 'icon-end']) {
        assert.ok(!element.hasAttribute(name));
      }
    });
  });
});

describe('Implicit submission', () => {
  let form: any;

  afterEach(() => {
    cleanup(form);
  });

  const setup = async (markup: string) => {
    form = document.createElement('form');
    form.innerHTML = markup;
    document.body.append(form);
    const button = form.querySelector('grantcodes-button');
    await button.updateComplete;
    // happy-dom has no ElementInternals and leaves form-associated custom elements out of form.elements.
    const values: (string | null)[] = [];
    button.internals = { form, setFormValue: (value: string | null) => values.push(value) };
    Object.defineProperty(form, 'elements', {
      value: [...form.querySelectorAll('input, textarea, button, grantcodes-button')],
    });
    const submissions: (string | null | undefined)[] = [];
    form.addEventListener('submit', (event: Event) => {
      event.preventDefault();
      submissions.push(values.at(-1));
    });
    return submissions;
  };

  const pressEnter = (selector: string, init: KeyboardEventInit = {}) => {
    const event = new window.KeyboardEvent('keydown', {
      key: 'Enter',
      bubbles: true,
      cancelable: true,
      ...init,
    });
    form.querySelector(selector).dispatchEvent(event);
    return event;
  };

  it('submits once with its name and value when Enter is pressed in a field', async () => {
    const submissions = await setup(
      '<input name="a"><input type="email"><grantcodes-button type="submit" name="action" value="send">Send</grantcodes-button>',
    );
    const event = pressEnter('input');
    assert.deepStrictEqual(submissions, ['send']);
    assert.strictEqual(event.defaultPrevented, true, "Stops the browser's submitter-less submission");
  });

  it('does not submit when the default button is disabled', async () => {
    const submissions = await setup(
      '<input name="a"><grantcodes-button type="submit" disabled>Send</grantcodes-button>',
    );
    pressEnter('input');
    assert.deepStrictEqual(submissions, []);
  });

  for (const [name, selector, init] of [
    ['in a textarea', 'textarea', {}],
    ['while composing', 'input', { isComposing: true }],
  ] as const) {
    it(`does not submit on Enter ${name}`, async () => {
      const submissions = await setup(
        '<input name="a"><textarea></textarea><grantcodes-button type="submit">Send</grantcodes-button>',
      );
      pressEnter(selector, init);
      assert.deepStrictEqual(submissions, []);
    });
  }

  it('leaves a form with a native submit button to the browser, so it submits once', async () => {
    const submissions = await setup(
      '<input name="a"><grantcodes-button type="submit">Send</grantcodes-button><button>Native</button>',
    );
    const event = pressEnter('input');
    assert.deepStrictEqual(submissions, []);
    assert.strictEqual(event.defaultPrevented, false);
  });
});
