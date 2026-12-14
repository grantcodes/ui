import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesSplitBar } from './split-bar.component.js';
import { calculateSegments } from './split-bar.calculations.js';
import './split-bar.js';

describe('calculateSegments', () => {
  it('calculates proportional shares and independently rounded percentages', () => {
    assert.deepEqual(
      calculateSegments([
        { id: 'first', label: 'First', value: 61 },
        { id: 'second', label: 'Second', value: 39 },
      ]).map(({ id, share, percentage }) => ({ id, share, percentage })),
      [
        { id: 'first', share: 0.61, percentage: 61 },
        { id: 'second', share: 0.39, percentage: 39 },
      ],
    );

    assert.deepEqual(
      calculateSegments([
        { id: 'first', label: 'First', value: 1 },
        { id: 'second', label: 'Second', value: 1 },
        { id: 'third', label: 'Third', value: 1 },
      ]).map(({ percentage }) => percentage),
      [33, 33, 33],
    );
  });

  it('handles valid, invalid, and very large values without mutating input', () => {
    const segments = [
      { id: 'large', label: 'Large', value: Number.MAX_VALUE },
      { id: 'small', label: 'Small', value: Number.MAX_VALUE / 2 },
      { id: 'zero', label: 'Zero', value: 0 },
      { id: 'negative', label: 'Negative', value: -1 },
      { id: 'infinite', label: 'Infinite', value: Infinity },
      { id: 'text', label: 'Text', value: '1' },
      { id: 'missing', label: 'Missing' },
      { id: 1, label: 'Malformed', value: 1 },
      null,
    ];
    const original = structuredClone(
      segments.map((segment) => (segment === null ? segment : { ...segment })),
    );
    const infinite = original[4];
    if (infinite) infinite.value = Infinity;

    const result = calculateSegments(segments);

    assert.deepEqual(
      result.map(({ id, percentage }) => ({ id, percentage })),
      [
        { id: 'large', percentage: 67 },
        { id: 'small', percentage: 33 },
        { id: 'zero', percentage: 0 },
        { id: 'negative', percentage: 0 },
        { id: 'infinite', percentage: 0 },
        { id: 'text', percentage: 0 },
        { id: 'missing', percentage: 0 },
      ],
    );
    assert.deepEqual(segments, original);
  });

  it('keeps zero entries and returns zero shares for empty or zero totals', () => {
    assert.deepEqual(calculateSegments(undefined), []);
    assert.deepEqual(calculateSegments({}), []);
    assert.deepEqual(
      calculateSegments([
        { id: 'zero', label: 'Zero', value: 0 },
        { id: 'also-zero', label: 'Also zero', value: 0 },
      ]).map(({ share, percentage }) => ({ share, percentage })),
      [
        { share: 0, percentage: 0 },
        { share: 0, percentage: 0 },
      ],
    );
  });

  it('uses supplied colours and cycles default token colours by input order', () => {
    assert.deepEqual(
      calculateSegments([
        { id: 'first', label: 'First', value: 1 },
        { id: 'second', label: 'Second', value: 1, color: 'rebeccapurple' },
        { id: 'third', label: 'Third', value: 1 },
        { id: 'fourth', label: 'Fourth', value: 1 },
      ]).map(({ color }) => color),
      [
        'var(--g-color-primary-500)',
        'rebeccapurple',
        'var(--g-color-tertiary-500)',
        'var(--g-color-primary-500)',
      ],
    );
  });
});

describe('grantcodes-split-bar', () => {
  let element: GrantCodesSplitBar;

  afterEach(() => cleanup(element));

  function mount(segments?: string) {
    element = document.createElement('grantcodes-split-bar') as GrantCodesSplitBar;
    if (segments !== undefined) element.setAttribute('segments', segments);
    document.body.append(element);
    return element;
  }

  it('renders an empty neutral bar by default', () => {
    mount();
    assert.ok(element.querySelector('.bar[aria-hidden="true"]'));
    assert.equal(element.querySelector('.legend'), null);
  });

  it('renders JSON segments as shares, percentages and swatches in order', () => {
    mount(
      JSON.stringify([
        { id: 'first', label: 'First', value: 61 },
        { id: 'second', label: 'Second', value: 39, color: 'var(--g-color-utility-success)' },
      ]),
    );
    const items = [...element.querySelectorAll<HTMLElement>('.legend .item')];
    assert.deepEqual(
      items.map((item) => [item.dataset.segmentId, item.querySelector('.percentage')?.textContent, item.querySelector('.label')?.textContent]),
      [
        ['first', '61%', 'First'],
        ['second', '39%', 'Second'],
      ],
    );
    const segments = [...element.querySelectorAll<HTMLElement>('.segment')];
    assert.match(segments[0]?.getAttribute('style') ?? '', /--_share: 61%/);
    assert.match(segments[1]?.getAttribute('style') ?? '', /--_color: var\(--g-color-utility-success\)/);
  });

  it('treats malformed JSON as empty', () => {
    mount('{not json');
    assert.equal(element.querySelector('.legend'), null);
  });

  it('updates when segments is replaced and escapes labels as text', async () => {
    mount(JSON.stringify([{ id: 'first', label: '<strong>First</strong>', value: 1 }]));
    assert.equal(element.querySelector('strong'), null);
    element.segments = [{ id: 'second', label: 'Second', value: 3 }];
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(element.querySelector('.label')?.textContent, 'Second');
    assert.equal(element.querySelector('.percentage')?.textContent, '100%');
  });
});
