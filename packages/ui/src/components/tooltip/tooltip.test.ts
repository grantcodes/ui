import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import './tooltip.js';

function mount(markup: string) {
  const container = document.createElement('div');
  container.append(document.createRange().createContextualFragment(markup));
  document.body.append(container);
  return container;
}

describe('grantcodes-tooltip', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('describes a native trigger with its tooltip text', () => {
    container = mount(
      '<grantcodes-tooltip><button>Export</button><span slot="tooltip">Downloads a CSV file</span></grantcodes-tooltip>',
    );
    const tip = container.querySelector('[slot="tooltip"]') as HTMLElement;
    assert.equal(tip.getAttribute('role'), 'tooltip');
    assert.ok(tip.id);
    assert.equal(container.querySelector('button')?.getAttribute('aria-describedby'), tip.id);
  });

  it('names the trigger with kind="label"', () => {
    container = mount(
      '<grantcodes-tooltip kind="label"><button>×</button><span slot="tooltip">Close</span></grantcodes-tooltip>',
    );
    const tip = container.querySelector('[slot="tooltip"]') as HTMLElement;
    assert.equal(container.querySelector('button')?.getAttribute('aria-labelledby'), tip.id);
  });

  it('names the icon of an icon-only trigger with kind="label"', () => {
    container = mount(
      '<grantcodes-tooltip kind="label"><button> <grantcodes-icon aria-hidden="true"><svg></svg></grantcodes-icon> </button><span slot="tooltip">Close</span></grantcodes-tooltip>',
    );
    const tip = container.querySelector('[slot="tooltip"]') as HTMLElement;
    const icon = container.querySelector('grantcodes-icon');
    assert.equal(icon?.getAttribute('aria-labelledby'), tip.id);
    assert.equal(icon?.getAttribute('role'), 'img');
    assert.equal(icon?.hasAttribute('aria-hidden'), false);
    assert.equal(container.querySelector('button')?.hasAttribute('aria-labelledby'), false);
  });
});
