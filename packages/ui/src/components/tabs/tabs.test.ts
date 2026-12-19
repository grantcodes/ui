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

describe('grantcodes-tabs with a nav of links', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  const nav = `<grantcodes-tabs label="Plans" variant="segmented">
  <nav slot="tabs" aria-label="Account settings"><a href="/account" aria-current="page">Profile</a><a href="/account/security">Security</a></nav>
  <section>Profile settings</section>
</grantcodes-tabs>`;

  it('adds no tab roles, selection or panel hiding', async () => {
    const mounted = mount(nav);
    container = mounted.container;
    await settle();
    const row = mounted.tabs.querySelector('nav');
    const links = Array.from(mounted.tabs.querySelectorAll('a'));
    const page = mounted.tabs.querySelector('section');

    assert.deepEqual(mounted.tabs.tabs, []);
    assert.deepEqual(mounted.tabs.panels, []);
    assert.equal(row?.hasAttribute('role'), false);
    assert.equal(row?.getAttribute('aria-label'), 'Account settings');
    for (const link of links) {
      for (const name of ['role', 'aria-selected', 'aria-controls', 'tabindex', 'id']) {
        assert.equal(link.hasAttribute(name), false, `${name} on ${link.textContent}`);
      }
    }
    assert.equal(links[0]?.getAttribute('aria-current'), 'page');
    assert.equal(page?.hasAttribute('role'), false);
    assert.equal(page?.hasAttribute('hidden'), false);
  });

  it('ignores clicks and arrow keys', async () => {
    const mounted = mount(nav);
    container = mounted.container;
    const changes: Event[] = [];
    mounted.tabs.addEventListener('change', (event) => changes.push(event));
    const link = mounted.tabs.querySelector('a');
    link?.addEventListener('click', (event) => event.preventDefault());
    link?.click();
    const key = new window.KeyboardEvent('keydown', {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    link?.dispatchEvent(key);
    await settle();

    assert.equal(changes.length, 0);
    assert.equal(key.defaultPrevented, false);
  });

  it('reflects the variant', () => {
    const mounted = mount(nav);
    container = mounted.container;
    assert.equal(mounted.tabs.getAttribute('variant'), 'segmented');
  });
});
