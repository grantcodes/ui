import assert from 'node:assert/strict';
import fs from 'node:fs';
import { afterEach, beforeEach, describe, it } from 'node:test';

const { renderElena, renderTag } = await import('../src/elena-ssr.ts');

let warnings = [];
const warn = console.warn;

describe('Elena SSR', () => {
  // @elenajs/ssr only warns when a render throws and passes the tag through unexpanded.
  beforeEach(() => {
    warnings = [];
    console.warn = (...args) => warnings.push(args.join(' '));
  });

  afterEach(() => {
    console.warn = warn;
    assert.deepEqual(warnings, [], 'an Elena render fell back');
  });

  it('pins @elenajs/ssr to an exact version', () => {
    const { dependencies } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
    assert.match(dependencies['@elenajs/ssr'], /^\d+\.\d+\.\d+(-[\w.]+)?$/);
  });

  it('renders avatar initials under its image, so they show without JS when the image fails', () => {
    const html = renderTag('grantcodes-avatar', { src: '/gone.jpg', name: 'Ada Lovelace' });
    assert.match(html, /class="initials"[^>]*>AL</);
    assert.match(html, /background-image: url\(&quot;\/gone\.jpg&quot;\)|background-image: url\("\/gone\.jpg"\)/);
  });

  it('expands the avatar inside a person', () => {
    const html = renderTag('grantcodes-person', { name: 'Ada Lovelace', job: 'Analyst' });
    assert.match(html, /<grantcodes-avatar[^>]*hydrated[^>]*>.*class="initials"/s);
    assert.match(html, /Analyst/);
  });

  it('renders a seeded shape, and nothing for an unseeded one, so the browser draws it', () => {
    assert.match(renderTag('grantcodes-shape', { seed: 7 }), /<svg[^>]*viewBox/);
    assert.doesNotMatch(renderTag('grantcodes-shape', {}), /<svg/);
  });

  it('escapes props', () => {
    const html = renderTag('grantcodes-person', { name: '<img src=x onerror=alert(1)>' });
    assert.doesNotMatch(html, /<img/);
    assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  });

  it('expands primitives inside page markup and leaves other tags alone', () => {
    const html = renderElena('<main><p>Hi</p><grantcodes-avatar name="Ada Lovelace"></grantcodes-avatar><grantcodes-button><button>Send</button></grantcodes-button></main>');
    assert.match(html, /^<main><p>Hi<\/p><grantcodes-avatar name="Ada Lovelace" hydrated><span class="initials"/);
    assert.match(html, /<grantcodes-button><button>Send<\/button><\/grantcodes-button><\/main>$/);
  });
});
