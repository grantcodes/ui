import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesDialog } from './dialog.component.js';
import './dialog.js';

const mutations = () => new Promise((resolve) => setTimeout(resolve, 0));

function mount(inner: string, attributes = '') {
  const container = document.createElement('div');
  container.append(
    document
      .createRange()
      .createContextualFragment(`<grantcodes-dialog ${attributes}><dialog>${inner}</dialog></grantcodes-dialog>`),
  );
  document.body.append(container);
  const host = container.querySelector('grantcodes-dialog') as GrantCodesDialog;
  return { container, host, dialog: host.dialog as HTMLDialogElement };
}

describe('grantcodes-dialog', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('keeps the native dialog in light DOM, closed by default', () => {
    const mounted = mount('<p>Hi</p>');
    container = mounted.container;
    assert.equal(mounted.host.shadowRoot, null);
    assert.equal(mounted.dialog.open, false);
    assert.equal(mounted.host.open, false);
  });

  it('names the dialog by the heading in its header', () => {
    const mounted = mount('<header slot="header"><h2>Settings</h2></header><p>Hi</p>');
    container = mounted.container;
    const heading = mounted.dialog.querySelector('h2') as HTMLElement;
    assert.ok(heading.id);
    assert.equal(mounted.dialog.getAttribute('aria-labelledby'), heading.id);
  });

  it('keeps a name the consumer gave the dialog', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment(
          '<grantcodes-dialog><dialog aria-label="Review"><header slot="header"><h2>Settings</h2></header></dialog></grantcodes-dialog>',
        ),
    );
    document.body.append(container);
    const dialog = container.querySelector('dialog') as HTMLDialogElement;
    assert.equal(dialog.getAttribute('aria-label'), 'Review');
    assert.equal(dialog.hasAttribute('aria-labelledby'), false);
  });

  it('opens and closes the dialog from the open property and announces both', async () => {
    const mounted = mount('<p>Hi</p>');
    container = mounted.container;
    const toggles: boolean[] = [];
    mounted.host.addEventListener('toggle', (event: Event) => {
      if (event instanceof CustomEvent) toggles.push(event.detail.open);
    });

    mounted.host.open = true;
    await mutations();
    assert.equal(mounted.dialog.open, true);

    mounted.dialog.close();
    await mutations();
    assert.equal(mounted.host.open, false);
    assert.deepEqual(toggles, [true, false]);
  });

  it('reflects fullscreen for the CSS', async () => {
    const mounted = mount('<p>Hi</p>', 'fullscreen');
    container = mounted.container;
    assert.equal(mounted.host.fullscreen, true);
    assert.ok(mounted.host.hasAttribute('fullscreen'));
  });
});
