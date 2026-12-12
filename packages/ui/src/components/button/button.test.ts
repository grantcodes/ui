import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, fixture } from '../../test-utils/index.js';
import type { GrantCodesButton } from './button.component.js';
import './button.js';

const ICON = '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>';

async function render(props: Partial<GrantCodesButton> & { text?: string } = {}) {
  return fixture<GrantCodesButton>('grantcodes-button', props);
}

describe('grantcodes-button', () => {
  let element: GrantCodesButton;

  afterEach(() => cleanup(element));

  it('renders a native button in light DOM from its text child', async () => {
    element = document.createElement('grantcodes-button') as GrantCodesButton;
    element.textContent = '  Save  ';
    document.body.append(element);
    await element.updateComplete;

    assert.equal(element.shadowRoot, null);
    const button = element.querySelector('button');
    assert.ok(button);
    assert.equal(button.getAttribute('type'), 'button');
    assert.equal(button.textContent?.trim(), 'Save');
    assert.ok(element.hasAttribute('hydrated'));
  });

  it('re-renders when text changes', async () => {
    element = await render({ text: 'Save' });
    element.text = 'Saved';
    await element.updateComplete;
    assert.equal(element.querySelector('button')?.textContent?.trim(), 'Saved');
  });

  it('forwards form, invoker and popover attributes to the button', async () => {
    element = await render({
      text: 'Go',
      type: 'submit',
      name: 'intent',
      value: 'save',
      form: 'f',
      commandfor: 'd',
      command: 'show-modal',
      popovertarget: 'p',
      popovertargetaction: 'show',
    });
    const button = element.querySelector('button');
    assert.ok(button);
    const attrs = Object.fromEntries(
      ['type', 'name', 'value', 'form', 'commandfor', 'command', 'popovertarget', 'popovertargetaction'].map(
        (name) => [name, button.getAttribute(name)],
      ),
    );
    assert.deepEqual(attrs, {
      type: 'submit',
      name: 'intent',
      value: 'save',
      form: 'f',
      commandfor: 'd',
      command: 'show-modal',
      popovertarget: 'p',
      popovertargetaction: 'show',
    });
  });

  it('omits unset optional attributes', async () => {
    element = await render({ text: 'Go' });
    const button = element.querySelector('button');
    for (const name of ['name', 'value', 'form', 'commandfor', 'aria-label', 'aria-expanded']) {
      assert.equal(button?.hasAttribute(name), false, name);
    }
  });

  it('renders ARIA state props on the control, not the host', async () => {
    element = await render({ text: 'Menu', controls: 'm', expanded: 'false', haspopup: 'menu', pressed: 'true' });
    const button = element.querySelector('button');
    assert.equal(button?.getAttribute('aria-controls'), 'm');
    assert.equal(button?.getAttribute('aria-expanded'), 'false');
    assert.equal(button?.getAttribute('aria-haspopup'), 'menu');
    assert.equal(button?.getAttribute('aria-pressed'), 'true');
    assert.equal(element.hasAttribute('aria-expanded'), false);

    element.expanded = 'true';
    await element.updateComplete;
    assert.equal(element.querySelector('button')?.getAttribute('aria-expanded'), 'true');
  });

  it('disables the native button', async () => {
    element = await render({ text: 'Go', disabled: true });
    assert.equal(element.querySelector('button')?.hasAttribute('disabled'), true);
    assert.ok(element.hasAttribute('disabled'));
  });

  it('renders a link when href is set', async () => {
    element = await render({ text: 'Read', href: '/post', current: 'page' });
    const link = element.querySelector('a');
    assert.ok(link);
    assert.equal(element.querySelector('button'), null);
    assert.equal(link.getAttribute('href'), '/post');
    assert.equal(link.getAttribute('aria-current'), 'page');
  });

  it('defaults rel to noopener noreferrer for a new-tab link', async () => {
    element = await render({ text: 'Read', href: '/post', target: '_blank' });
    assert.equal(element.querySelector('a')?.getAttribute('rel'), 'noopener noreferrer');
  });

  it('does not expose a disabled link as navigable', async () => {
    element = await render({ text: 'Read', href: '/post', disabled: true });
    const link = element.querySelector('a');
    assert.equal(link?.hasAttribute('href'), false);
    assert.equal(link?.getAttribute('aria-disabled'), 'true');
    assert.equal(link?.getAttribute('role'), 'link');
  });

  it('renders an icon before the text and a square button for icon only', async () => {
    element = await render({ text: 'Add', icon: ICON });
    const button = element.querySelector('button');
    assert.deepEqual(
      [...(button?.children ?? [])].map((child) => child.className),
      ['icon', 'text'],
    );
    assert.equal(button?.classList.contains('square'), false);

    element.text = '';
    element.label = 'Add';
    await element.updateComplete;
    const square = element.querySelector('button');
    assert.equal(square?.classList.contains('square'), true);
    assert.equal(square?.getAttribute('aria-label'), 'Add');
  });

  it('bubbles clicks from the native button to the host', async () => {
    element = await render({ text: 'Go' });
    let clicks = 0;
    element.addEventListener('click', () => clicks++);
    element.querySelector('button')?.click();
    assert.equal(clicks, 1);
  });

  it('moves focus to the native button', async () => {
    element = await render({ text: 'Go' });
    element.focus();
    assert.equal(document.activeElement, element.querySelector('button'));
  });
});
