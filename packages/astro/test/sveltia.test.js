import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import htm from 'htm';
import { parseDocument } from 'htmlparser2';
import { marked } from 'marked';
import { buildPage, fileUrl } from './astro-fixture.js';

const { blockPreviews } = await import('../src/sveltia/templates.ts');
const { createPagePreview } = await import('../src/sveltia/page.ts');

// A string renderer with the React prop names Sveltia's h takes.
const VOID = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ATTRIBUTES = { className: 'class', htmlFor: 'for', autoComplete: 'autocomplete', tabIndex: 'tabindex' };
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const escapeAttribute = (value) => escapeHtml(value).replaceAll('"', '&quot;');
const render = (node) => {
  if (node == null || node === false || node === true) return '';
  if (Array.isArray(node)) return node.map(render).join('');
  if (typeof node === 'object' && '__rendered' in node) return node.__rendered;
  return escapeHtml(node);
};
function h(tag, props, ...children) {
  let attributes = '';
  let inner = render(children);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || value === false) continue;
    if (key === 'dangerouslySetInnerHTML') inner = value.__html;
    else attributes += value === true ? ` ${ATTRIBUTES[key] ?? key}` : ` ${ATTRIBUTES[key] ?? key}="${escapeAttribute(value)}"`;
  }
  return { __rendered: VOID.has(tag) ? `<${tag}${attributes}>` : `<${tag}${attributes}>${inner}</${tag}>` };
}
const html = htm.bind(h);
const markdown = (source) => marked.parse(source);
const preview = (type, block, path = 'blocks.0') => render(blockPreviews[type](block, { html, markdown, path }));

// One of every block, parsed by the block schema in the fixture so both sides see its defaults.
const BLOCKS = [
  { type: 'hero', id: 'intro', title: 'Hello', subtitle: 'Sub', button: 'Go', href: '/go', image: '/hero.jpg', align: 'center', shape: { corner: 'bottom-left', seed: 7, animated: true } },
  { type: 'text', content: '## Heading\n\nSome *text*.' },
  { type: 'gallery', images: [{ src: '/a.jpg', alt: 'A', caption: 'Cap' }, { src: '/b.jpg' }] },
  { type: 'gallery', filmstrip: true, images: [{ src: '/c.jpg', alt: 'C' }] },
  { type: 'accordion', items: [{ title: 'One', content: 'Plain' }, { title: 'Two', htmlContent: '<p><b>Rich</b></p>' }] },
  { type: 'cards', cards: [{ title: 'Linked', description: 'D', image: '/i.jpg', href: '/x' }, { title: 'Plain' }] },
  { type: 'cta', heading: 'Ready?', text: 'Body', align: 'center', variant: 'brand', actions: [{ label: 'Go', href: '/go' }, { label: 'Bad', href: 'javascript:alert(1)' }] },
  { type: 'feature-list', heading: 'Features', subtitle: 'Why', items: [{ title: 'Fast', icon: 'zap', href: '/fast' }, { title: 'Plain', description: 'D' }] },
  { type: 'stats', heading: 'Numbers', items: [{ label: 'Projects', value: '42', context: 'Yearly' }, { label: 'Uptime', value: '99%' }] },
  { type: 'logo-cloud', heading: 'Trusted by', logos: [{ name: 'Acme', src: '/acme.svg', href: '/acme' }, { name: 'Globex', src: '/g.svg', alt: 'G' }] },
  { type: 'testimonials', heading: 'Quotes', layout: 'list', items: [{ quote: 'Lovely', name: 'Ada Lovelace', role: 'Analyst' }] },
  { type: 'pricing', heading: 'Plans', tiers: [{ name: 'Pro', price: '$9', period: 'month', description: 'D', highlighted: true, features: [{ text: 'A', included: true }, { text: 'B', included: false }], cta: { label: 'Buy', href: '/buy' } }] },
  { type: 'newsletter', heading: 'Join', text: 'Monthly', action: '/subscribe', disclaimer: 'No spam' },
  { type: 'media-text', title: 'Space', text: 'Room', media: { src: '/m.jpg', alt: 'M' }, reverse: true, cta: { label: 'Visit', href: '/v' } },
  { type: 'map', lat: 41.6, lng: 2.2, label: 'Office', height: '20rem', directionsUrl: '/d' },
  { type: 'countdown', target: '2030-01-01T00:00:00Z', showSeconds: true },
];

let fixture;
function astroBlocks() {
  fixture ??= (() => {
    const page = buildPage(
      (directory) => `---
import BlockRenderer from '${fileUrl(directory, 'src', 'blocks', 'renderer.astro')}';
import { blockSchema } from '${fileUrl(directory, 'src', 'blocks', 'schemas', 'index.ts')}';
const blocks = ${JSON.stringify(BLOCKS)}.map((block) => blockSchema.parse(block));
---
<script type="application/json" id="parsed" set:html={JSON.stringify(blocks)}></script>
{blocks.map((block) => <section data-parity><BlockRenderer block={block} /></section>)}
`,
    );
    const document = parseDocument(page);
    const sections = [];
    const parsed = [];
    const walk = (node) => {
      if (node.attribs && 'data-parity' in node.attribs) sections.push(node);
      else if (node.attribs?.id === 'parsed') parsed.push(JSON.parse(node.children.map((child) => child.data).join('')));
      else node.children?.forEach(walk);
    };
    walk(document);
    return { sections, blocks: parsed[0] };
  })();
  return fixture;
}

// Markup that may differ without the page looking different: Astro's own attributes, the preview's
// edit links, whitespace, attribute order, and what server rendering adds inside primitives.
const IGNORED = /^(data-astro-|data-key-path$|tabindex$|hydrated$)/;
const SERVER_RENDERED = new Set(['grantcodes-person', 'grantcodes-avatar', 'grantcodes-shape']);
function normalise(nodes) {
  return nodes
    .map((node) => {
      if (node.type === 'text') return node.data.replace(/\s+/g, ' ').trim();
      if (node.type !== 'tag' && node.type !== 'script') return '';
      if (node.name === 'script' || node.name === 'style') return '';
      const attributes = Object.entries(node.attribs)
        .filter(([name]) => !IGNORED.test(name))
        .map(([name, value]) => [name, name === 'id' || name === 'for' ? value.replace(/^newsletter-email-.*/, 'newsletter-email') : value])
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, value]) => (value === '' ? name : `${name}="${value}"`))
        .join(' ');
      const inner = SERVER_RENDERED.has(node.name) ? '' : normalise(node.children);
      return `<${node.name}${attributes ? ` ${attributes}` : ''}>${inner}</${node.name}>`;
    })
    .filter(Boolean)
    .join('');
}

describe('@grantcodes/astro/sveltia previews', () => {
  it('write the same markup as the Astro blocks for every block type', () => {
    const { sections, blocks } = astroBlocks();
    assert.equal(sections.length, BLOCKS.length);
    blocks.forEach((block, index) => {
      const expected = normalise(sections[index].children);
      const actual = normalise(parseDocument(preview(block.type, block, `blocks.${index}`)).children);
      assert.equal(actual, expected, `${block.type} (block ${index}) differs from its Astro block`);
    });
  });

  it('link elements to their fields for click-to-edit', () => {
    const markup = preview('stats', { items: [{ label: 'A', value: '1' }, { label: 'B', value: '2' }] }, 'blocks.3');
    assert.match(markup, /<grantcodes-stats data-key-path="blocks\.3">/);
    assert.match(markup, /<div data-key-path="blocks\.3\.items\.1">/);
  });

  it('renders every block of the entry, a note for unknown types, and overrides', () => {
    const PagePreview = createPagePreview({
      html,
      markdown,
      blocks: { form: (block, { html: tag, path }) => tag`<form data-key-path=${path}>${block.title}</form>` },
    });
    const entry = (blocks) => ({ getIn: () => ({ toJS: () => blocks }) });
    const markup = render(
      PagePreview({ entry: entry([{ type: 'form', title: 'Contact' }, { type: 'mystery' }, { type: 'stats', items: [] }]) }),
    );
    assert.match(markup, /<form data-key-path="blocks\.0">Contact<\/form>/);
    assert.match(markup, /No preview for the "mystery" block\./);
    assert.match(markup, /<grantcodes-stats data-key-path="blocks\.2">/);
    assert.match(render(PagePreview({ entry: entry([]) })), /Add a block to see it here\./);
  });
});
