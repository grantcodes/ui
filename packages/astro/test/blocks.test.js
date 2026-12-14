import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildPage, fileUrl } from './astro-fixture.js';

function buildFixture() {
  return buildPage((directory) => `---
import Gallery from '${fileUrl(directory, 'src', 'blocks', 'gallery.astro')}';
import Hero from '${fileUrl(directory, 'src', 'blocks', 'hero.astro')}';
import Newsletter from '${fileUrl(directory, 'src', 'blocks', 'newsletter.astro')}';
import BlockRenderer from '${fileUrl(directory, 'src', 'blocks', 'renderer.astro')}';
import { blockSchema } from '${fileUrl(directory, 'src', 'blocks', 'schemas', 'index.ts')}';
const gallery = blockSchema.parse({ type: 'gallery', filmstrip: true, images: [{ src: '/renderer.jpg', alt: 'Renderer image', caption: 'Renderer caption' }] });
const hero = blockSchema.parse({ type: 'hero', id: 'schema-hero', title: 'Schema hero', image: '/hero.jpg', shape: { corner: 'bottom-left', seed: 7 } });
const features = blockSchema.parse({ type: 'feature-list', heading: 'Features', items: [{ title: 'Fast', icon: 'zap', href: '/fast' }] });
const testimonials = blockSchema.parse({ type: 'testimonials', items: [{ quote: 'Lovely', name: 'Ada Lovelace', role: 'Analyst' }] });
const cta = blockSchema.parse({ type: 'cta', heading: 'Schema CTA', text: 'CTA body', align: 'center', variant: 'brand', actions: [{ label: 'Sign up', href: '/signup' }, { label: 'Bad', href: 'javascript:alert(1)' }] });
---
<Gallery filmstrip images={[{ src: '/direct.jpg', alt: 'Direct image', caption: 'Direct caption' }]} />
<Newsletter heading="Subscribe" action="/subscribe" disclaimer="No spam." />
<Hero title="Slotted hero" variant="plain">
  <grantcodes-shape slot="background" seed="7"></grantcodes-shape>
  <grantcodes-blob slot="media"><img src="/me.jpg" alt="Portrait of Grant" /></grantcodes-blob>
  <p>Hero body</p>
</Hero>
<BlockRenderer block={gallery} />
<BlockRenderer block={hero} />
<BlockRenderer block={cta} />
<BlockRenderer block={features} />
<BlockRenderer block={testimonials} />
`);
}

let fixtureHtml;

function getFixtureHtml() {
  fixtureHtml ??= buildFixture();
  return fixtureHtml;
}

describe('@grantcodes/astro blocks', () => {
  it('renders gallery filmstrips and captions through direct and renderer use', () => {
    const html = getFixtureHtml();

    assert.equal((html.match(/<grantcodes-gallery[^>]*variant="filmstrip"/g) ?? []).length, 2);
    assert.match(html, /Direct caption/);
    assert.match(html, /Renderer caption/);
  });

  it('renders schema-supported hero images and block ids', () => {
    const html = getFixtureHtml();

    assert.match(html, /<grantcodes-hero[^>]*id="schema-hero"/);
    assert.match(html, /<img(?=[^>]*slot="media")(?=[^>]*alt="")[^>]*src="\/hero.jpg"/);
  });

  it('passes media and background children through the hero block', () => {
    const html = getFixtureHtml();

    assert.match(html, /<grantcodes-blob[^>]*slot="media"[^>]*>\s*<img[^>]*alt="Portrait of Grant"/);
    assert.match(html, /<grantcodes-shape[^>]*slot="background"/);
    assert.match(html, /Hero body/);
  });

  it('writes the cta as a heading, text and button group, dropping script URLs', () => {
    const html = getFixtureHtml();

    assert.match(html, /<grantcodes-cta(?=[^>]*align="center")(?=[^>]*variant="brand")[^>]*>\s*<h2>Schema CTA<\/h2>\s*<p>CTA body<\/p>\s*<grantcodes-button-group variant="spaced">/);
    assert.match(html, /<grantcodes-button>\s*<a href="\/signup">Sign up<\/a>/);
    assert.doesNotMatch(html, /javascript:/);
  });

  it('server-renders the hero heading and button as plain markup', () => {
    const html = getFixtureHtml();

    assert.match(html, /<grantcodes-hero[^>]*id="schema-hero"[^>]*>[\s\S]*?<h1>Schema hero<\/h1>/);
  });

  it('server-renders a seeded hero shape in the background slot', () => {
    const hero = getFixtureHtml().match(/<grantcodes-hero[^>]*id="schema-hero"[\s\S]*?<\/grantcodes-hero>/)[0];
    const shape = hero.match(/<grantcodes-shape[^>]*>/)[0];

    assert.match(shape, /slot="background"/);
    assert.match(shape, /corner="bottom-left"/);
    assert.match(shape, /hydrated/);
    assert.match(hero, /<grantcodes-shape[^>]*>[\s\S]*?<svg[\s\S]*?<path/);
  });

  it('writes feature items with their Lucide icon and a heading link', () => {
    const html = getFixtureHtml();

    assert.match(html, /<li>\s*<grantcodes-icon aria-hidden="true">\s*<svg\s+class="lucide lucide-zap"/);
    assert.match(html, /<h3><a href="\/fast">Fast<\/a><\/h3>/);
  });

  it('writes testimonials as figures with a server-rendered person', () => {
    const html = getFixtureHtml();

    assert.match(html, /<blockquote><p>Lovely<\/p><\/blockquote>/);
    assert.match(html, /<grantcodes-person[^>]*hydrated[^>]*>[\s\S]*?class="initials"[^>]*>AL</);
  });

  it('writes the newsletter as a native form with a labelled email field', () => {
    const html = getFixtureHtml();

    assert.match(html, /<form action="\/subscribe" method="post">\s*<label for="(newsletter-email-\w+)">Email address<\/label>\s*<input id="\1" type="email"/);
    assert.match(html, /<grantcodes-button><button type="submit">Subscribe<\/button><\/grantcodes-button>/);
    assert.match(html, /<small>No spam\.<\/small>/);
  });
});
