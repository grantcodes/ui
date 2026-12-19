import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import { nearestSnap, releaseSpeed } from './sheet.calculations.js';
import type { GrantCodesSheet } from './sheet.js';
import './sheet.js';

function mount(attributes = '') {
  const container = document.createElement('div');
  container.append(
    document.createRange().createContextualFragment(
      `<grantcodes-sheet aria-label="Places" ${attributes}>
        <button slot="handle" type="button"></button>
        <header slot="header"><h2>Places</h2><button type="button" class="action">Filter</button></header>
        <div><p>Content</p></div>
        <footer slot="footer"><button type="button">Add</button></footer>
      </grantcodes-sheet>`,
    ),
  );
  document.body.append(container);
  const sheet = container.querySelector('grantcodes-sheet') as GrantCodesSheet;
  return { container, sheet, handle: sheet.querySelector<HTMLButtonElement>('[slot="handle"]')! };
}

function snaps(sheet: HTMLElement) {
  const seen: string[] = [];
  sheet.addEventListener('snap-change', (event) => seen.push((event as CustomEvent).detail.snap));
  return seen;
}

function key(target: HTMLElement, name: string) {
  const event = new window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
}

describe('grantcodes-sheet', () => {
  let container: HTMLElement;

  afterEach(() => container?.remove());

  it('starts at half, reflected, and names the handle with the size', async () => {
    const mounted = mount();
    container = mounted.container;
    assert.equal(mounted.sheet.shadowRoot, null);
    assert.equal(mounted.sheet.snap, 'half');
    assert.equal(mounted.sheet.getAttribute('snap'), 'half');
    assert.equal(mounted.handle.getAttribute('aria-label'), 'Sheet size: half. Change size');

    mounted.sheet.snap = 'full';
    await mounted.sheet.updateComplete;
    assert.equal(mounted.sheet.getAttribute('snap'), 'full');
    assert.equal(mounted.handle.getAttribute('aria-label'), 'Sheet size: full. Change size');
  });

  it('takes its stop from the attribute, without announcing a programmatic change', async () => {
    const mounted = mount('snap="peek"');
    container = mounted.container;
    const seen = snaps(mounted.sheet);
    assert.equal(mounted.sheet.snap, 'peek');
    mounted.sheet.setAttribute('snap', 'full');
    await mounted.sheet.updateComplete;
    assert.equal(mounted.sheet.snap, 'full');
    assert.deepEqual(seen, []);
  });

  it('cycles peek → half → full → peek on a handle click and announces each', () => {
    const mounted = mount('snap="peek"');
    container = mounted.container;
    const seen = snaps(mounted.sheet);
    mounted.handle.click();
    mounted.handle.click();
    mounted.handle.click();
    assert.deepEqual(seen, ['half', 'full', 'peek']);
    assert.equal(mounted.sheet.snap, 'peek');
  });

  it('steps with ArrowUp and ArrowDown on the handle and stops at the ends', () => {
    const mounted = mount('snap="half"');
    container = mounted.container;
    const seen = snaps(mounted.sheet);
    assert.equal(key(mounted.handle, 'ArrowUp').defaultPrevented, true);
    key(mounted.handle, 'ArrowUp');
    key(mounted.handle, 'ArrowDown');
    key(mounted.handle, 'ArrowDown');
    key(mounted.handle, 'ArrowDown');
    assert.deepEqual(seen, ['full', 'half', 'peek']);
    assert.equal(key(mounted.handle, 'Home').defaultPrevented, false);
  });

  it('leaves header controls and other keys alone', () => {
    const mounted = mount();
    container = mounted.container;
    const seen = snaps(mounted.sheet);
    const action = mounted.sheet.querySelector<HTMLButtonElement>('.action')!;
    action.click();
    assert.equal(key(action, 'ArrowUp').defaultPrevented, false);
    assert.deepEqual(seen, []);
  });

  it('drags only from the handle, empty header space and data-sheet-drag', () => {
    const mounted = mount();
    container = mounted.container;
    const { sheet } = mounted;
    const header = sheet.querySelector('[slot="header"]')!;
    assert.equal(sheet._region(mounted.handle), mounted.handle);
    assert.equal(sheet._region(header.querySelector('h2')!), header);
    assert.equal(sheet._region(header.querySelector('.action')!), null);
    assert.equal(sheet._region(sheet.querySelector('p')!), null);
    sheet.querySelector('p')!.setAttribute('data-sheet-drag', '');
    assert.equal(sheet._region(sheet.querySelector('p')!), sheet.querySelector('p'));
  });

  it('static turns off the handle, keys and drag', () => {
    const mounted = mount('static snap="half"');
    container = mounted.container;
    const seen = snaps(mounted.sheet);
    assert.equal(mounted.sheet.static, true);
    mounted.handle.click();
    key(mounted.handle, 'ArrowUp');
    mounted.sheet
      .querySelector('h2')!
      .dispatchEvent(
        new window.PointerEvent('pointerdown', {
          bubbles: true,
          isPrimary: true,
          button: 0,
          pointerId: 1,
        }),
      );
    assert.equal(mounted.sheet._drag, null);
    assert.deepEqual(seen, []);
    assert.equal(mounted.sheet.snap, 'half');
  });

  it('reports the covered area on its parent once settled', () => {
    const mounted = mount();
    container = mounted.container;
    assert.equal(container.style.getPropertyValue('--g-sheet-inset-block-end'), '0px');
    assert.deepEqual(mounted.sheet.insets, { top: 0, right: 0, bottom: 0, left: 0 });
  });
});

describe('sheet calculations', () => {
  const heights = { peek: 80, half: 400, full: 760 };

  it('snaps to the nearest stop', () => {
    assert.equal(nearestSnap(heights, 100), 'peek');
    assert.equal(nearestSnap(heights, 300), 'half');
    assert.equal(nearestSnap(heights, 700), 'full');
  });

  it('measures speed over the last 100ms only', () => {
    const samples = [
      { y: 500, t: 0 },
      { y: 450, t: 50 },
      { y: 400, t: 100 },
    ];
    // 100px up in 100ms.
    assert.equal(releaseSpeed(samples, { y: 400, t: 100 }), 1);
    // Held still for 200ms before letting go: no flick.
    assert.equal(releaseSpeed(samples, { y: 400, t: 300 }), 0);
  });
});
