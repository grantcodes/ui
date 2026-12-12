import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesTabs } from './tabs.component.js';
import './tabs.js';

const markup = `<grantcodes-tabs label="Plans">
  <div slot="tabs"><button type="button">One</button><button type="button">Two</button><button type="button">Three</button></div>
  <section>First</section><section>Second</section><section>Third</section>
</grantcodes-tabs>`;

function mount(html = markup) {
  const container = document.createElement('div');
  container.append(document.createRange().createContextualFragment(html));
  document.body.append(container);
  return { container, tabs: container.querySelector('grantcodes-tabs') as GrantCodesTabs };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('grantcodes-tabs', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('links each button to its panel and shows the first', () => {
    const mounted = mount();
    container = mounted.container;
    const [first, second] = mounted.tabs.tabs;
    const panels = mounted.tabs.panels;
    const row = mounted.tabs.querySelector('[slot="tabs"]');

    assert.equal(row?.getAttribute('role'), 'tablist');
    assert.equal(row?.getAttribute('aria-label'), 'Plans');
    assert.equal(first?.getAttribute('role'), 'tab');
    assert.equal(first?.getAttribute('aria-selected'), 'true');
    assert.equal(first?.getAttribute('tabindex'), '0');
    assert.equal(second?.getAttribute('aria-selected'), 'false');
    assert.equal(second?.getAttribute('tabindex'), '-1');
    assert.equal(first?.getAttribute('aria-controls'), panels[0]?.id);
    assert.equal(panels[0]?.getAttribute('aria-labelledby'), first?.id);
    assert.equal(panels[0]?.getAttribute('role'), 'tabpanel');
    assert.equal(panels[0]?.hasAttribute('hidden'), false);
    assert.equal(panels[1]?.hasAttribute('hidden'), true);
  });

  it('selects a tab on click and announces it', async () => {
    const mounted = mount();
    container = mounted.container;
    const changes: number[] = [];
    mounted.tabs.addEventListener('change', (event) => {
      if (event instanceof CustomEvent) changes.push(event.detail.selected);
    });
    mounted.tabs.tabs[2]?.click();
    await settle();

    assert.equal(mounted.tabs.selected, 2);
    assert.deepEqual(changes, [2]);
    assert.equal(mounted.tabs.tabs[2]?.getAttribute('aria-selected'), 'true');
    assert.equal(mounted.tabs.panels[0]?.hasAttribute('hidden'), true);
    assert.equal(mounted.tabs.panels[2]?.hasAttribute('hidden'), false);
  });

  it('starts on the selected attribute', () => {
    const mounted = mount(markup.replace('label="Plans"', 'label="Plans" selected="1"'));
    container = mounted.container;
    assert.equal(mounted.tabs.tabs[1]?.getAttribute('aria-selected'), 'true');
    assert.equal(mounted.tabs.panels[1]?.hasAttribute('hidden'), false);
  });

  it('links tabs added later', async () => {
    const mounted = mount();
    container = mounted.container;
    const button = document.createElement('button');
    const panel = document.createElement('section');
    mounted.tabs.querySelector('[slot="tabs"]')?.append(button);
    mounted.tabs.append(panel);
    await settle();

    assert.equal(button.getAttribute('role'), 'tab');
    assert.equal(button.getAttribute('aria-controls'), panel.id);
    assert.equal(panel.hasAttribute('hidden'), true);
  });
});
