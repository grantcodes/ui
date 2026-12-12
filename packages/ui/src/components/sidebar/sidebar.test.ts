import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import type { GrantCodesSidebar } from './sidebar.js';
import './sidebar.js';

function mount(attributes = '') {
  const container = document.createElement('div');
  container.append(
    document
      .createRange()
      .createContextualFragment(
        `<grantcodes-sidebar id="side" aria-label="Navigation" ${attributes}><dialog><nav slot="content">Nav</nav></dialog></grantcodes-sidebar>`,
      ),
  );
  document.body.append(container);
  return { container, sidebar: container.querySelector('grantcodes-sidebar') as GrantCodesSidebar };
}

describe('grantcodes-sidebar', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('names its dialog and starts closed', () => {
    const mounted = mount();
    container = mounted.container;
    assert.equal(mounted.sidebar.open, false);
    assert.equal(mounted.sidebar.dialog?.getAttribute('aria-label'), 'Navigation');
  });

  it('requests and applies a change unless it is cancelled', () => {
    const mounted = mount();
    container = mounted.container;
    const requests: boolean[] = [];
    mounted.sidebar.addEventListener('drawer-toggle', (event: Event) => {
      if (event instanceof CustomEvent) requests.push(event.detail.open);
    });
    mounted.sidebar.requestOpen(true);
    assert.equal(mounted.sidebar.open, true);

    mounted.sidebar.addEventListener('drawer-toggle', (event) => event.preventDefault(), { once: true });
    mounted.sidebar.requestOpen(false);
    assert.equal(mounted.sidebar.open, true);
    assert.deepEqual(requests, [true, false]);
  });

  it('leaves controlled state to the application', () => {
    const mounted = mount('controlled');
    container = mounted.container;
    mounted.sidebar.requestOpen(true);
    assert.equal(mounted.sidebar.open, false);
  });
});
