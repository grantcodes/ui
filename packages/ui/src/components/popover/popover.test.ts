import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesPopover } from './popover.component.js';
import './popover.js';

describe('grantcodes-popover', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('makes the panel a popover its trigger toggles natively', () => {
    container = document.createElement('div');
    container.append(
      document
        .createRange()
        .createContextualFragment(
          '<grantcodes-popover><button slot="trigger">Open</button><div slot="panel"><input></div></grantcodes-popover>',
        ),
    );
    document.body.append(container);
    const popover = container.querySelector('grantcodes-popover') as GrantCodesPopover;
    const panel = popover.panel as HTMLElement;

    assert.equal(popover.shadowRoot, null);
    assert.equal(panel.getAttribute('popover'), 'auto');
    assert.ok(panel.id);
    assert.equal(popover.trigger?.getAttribute('popovertarget'), panel.id);
    assert.equal(panel.tabIndex, -1);
    assert.equal(popover.getAttribute('placement'), 'bottom-start');
  });
});
