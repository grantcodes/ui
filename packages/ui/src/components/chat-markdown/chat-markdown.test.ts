import { strict as assert } from 'node:assert';
import { afterEach, describe, it, mock } from 'node:test';
// DOMPurify binds to the global window when it loads, so the DOM must exist first.
import '../../test-utils/index.js';
import { marked } from 'marked';
import { cleanup, fixture } from '../../test-utils/index.js';
import './chat-markdown.js';
import { markdownBlocks, renderBlock, StreamingMarkdown } from './markdown.js';

describe('streaming Markdown', () => {
  it('re-renders only the streaming block; finished blocks come from the cache', () => {
    const renderer = new StreamingMarkdown();
    renderer.render('# Title\n\nFirst para\n\nSecond', true);
    const parse = mock.method(marked, 'parse');
    const html = renderer.render('# Title\n\nFirst para\n\nSecond para', true);
    assert.equal(parse.mock.callCount(), 1);
    assert.equal(html.length, 3);
    parse.mock.restore();
  });

  for (const [name, source, expected] of [
    ['open bold', 'Some **bold', '<strong>bold</strong>'],
    ['open code fence', '```js\nconst a = 1', '<code'],
    ['half link', 'See [the docs](https://exa', 'the docs'],
  ]) {
    it(`repairs an ${name} while streaming`, () => {
      const html = new StreamingMarkdown().render(source, true).join('');
      assert.ok(html.includes(expected), html);
      assert.ok(!html.includes('**'), html);
    });
  }

  // DOMPurify misbehaves under happy-dom (it keeps handlers and drops allowed tags), so
  // sanitising is tested in Chromium by the Sanitised story in chat-markdown.stories.ts.
  it('renders a block through marked and DOMPurify', () => {
    assert.match(renderBlock('Some *text*'), /<em>text<\/em>/);
  });

  it('splits top-level blocks by Markdown structure', () => {
    assert.equal(markdownBlocks('a\n\n- one\n- two\n\n```\ncode\n```').length, 3);
  });
});

describe('ChatMarkdown Component', () => {
  let element: HTMLElement & { text: string; streaming: boolean; updateComplete: Promise<boolean> };

  afterEach(() => cleanup(element));

  it('renders one block per top-level Markdown block', async () => {
    element = await fixture('grantcodes-chat-markdown', { text: 'One\n\nSome *text*' });
    const blocks = element.shadowRoot?.querySelectorAll('.block') ?? [];
    assert.equal(blocks.length, 2);
    assert.ok(element.shadowRoot?.querySelector('em'));
  });

  it('marks only the last block as streaming', async () => {
    element = await fixture('grantcodes-chat-markdown', {
      text: 'First\n\nSecond **bo',
      streaming: true,
    });
    const blocks = [...(element.shadowRoot?.querySelectorAll('.block') ?? [])];
    assert.deepEqual(
      blocks.map((block) => block.classList.contains('streaming')),
      [false, true],
    );
    assert.ok(element.shadowRoot?.querySelector('strong'));
  });
});
