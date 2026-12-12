import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import '../../test-utils/index.js';
import { mf2 } from 'microformats-parser';
import { jf2ToMf2, type Mf2Item, type PostOptions } from '../../mf2.js';
import * as fixtures from '../../test-utils/mf2-fixtures.js';
import type { GrantCodesPost } from './post.component.js';
import './post.js';

const sanitize = (html: string) => html.replace(/<script[\s\S]*?<\/script>/gi, '');

let mounted: GrantCodesPost[] = [];

function mount(entry: Mf2Item | null, options: PostOptions = { sanitize }) {
  const element = document.createElement('grantcodes-post') as GrantCodesPost;
  element.options = options;
  element.entry = entry;
  document.body.append(element);
  mounted.push(element);
  return element;
}

const render = (entry: Mf2Item, options?: PostOptions) => mount(entry, options).innerHTML;

/** The first top-level item the parser finds in the rendered markup. */
const parse = (html: string) => mf2(html, { baseUrl: 'https://ada.example/' }).items[0] as { type: string[]; properties: any };

describe('grantcodes-post', () => {
  afterEach(() => {
    for (const element of mounted) element.remove();
    mounted = [];
  });

  it('renders a note as an h-entry with author, permalink, content, categories and syndication', () => {
    const item = parse(render(fixtures.note));
    assert.deepEqual(item.type, ['h-entry']);
    const { author, url, published, content, category, syndication } = item.properties;
    assert.equal(author[0].properties.name[0], 'Ada Lovelace');
    assert.equal(author[0].properties.photo[0], 'https://ada.example/me.jpg');
    assert.deepEqual(author[0].properties.url, ['https://ada.example/']);
    assert.deepEqual(url, ['https://ada.example/notes/1']);
    assert.deepEqual(published, ['2026-01-08T12:00:00Z']);
    assert.equal(content[0].html, '<p>A short note about the <b>harbour</b>.</p>');
    assert.deepEqual(category, ['walks', 'harbour']);
    assert.deepEqual(syndication, ['https://social.example/@ada/1']);
  });

  it('renders content as plain text when no sanitize function is given', () => {
    const html = render(fixtures.note, {});
    assert.doesNotMatch(html, /<b>harbour<\/b>/);
    assert.equal(parse(html).properties.content[0].value, 'A short note about the harbour.');
  });

  it('renders an article name at the heading level, and only its summary when compact', () => {
    const html = render(fixtures.article, { sanitize, headingLevel: 3 });
    assert.match(html, /<h3 class="post-title"><span class="p-name">On the value of small tools<\/span><\/h3>/);
    const full = parse(html).properties;
    assert.deepEqual(full.name, ['On the value of small tools']);
    assert.equal(full.content[0].value, 'Small tools do one thing well.');

    const compactHtml = render(fixtures.article, { compact: true, sanitize });
    const compact = parse(compactHtml).properties;
    assert.deepEqual(compact.summary, ['Why short feedback loops change how software is made.']);
    assert.equal(compact.content, undefined);
    assert.match(compactHtml, /<grantcodes-button variant="outline"[^>]*><a href="https:\/\/ada.example\/articles\/small-tools"/);
  });

  it('keeps the name of a named response and its content in compact cards', () => {
    const props = parse(render(fixtures.namedBookmark, { compact: true, sanitize })).properties;
    assert.deepEqual(props.name, ['Worth reading']);
    assert.deepEqual(props['bookmark-of'], ['https://grace.example/posts/compilers']);
    assert.equal(props.content[0].value, 'Clear thinking about who programs are for.');
  });

  it('renders photos with alt text', () => {
    const photos = parse(render(fixtures.photo)).properties.photo;
    assert.deepEqual(photos[0], { value: 'https://picsum.photos/seed/harbour-1/1200/800', alt: 'Boats at dusk' });
    assert.equal(photos.length, 3);
  });

  it('renders an embedded reply context as a u-in-reply-to h-cite, with its author even under hideAuthor', () => {
    const html = render(fixtures.reply, { sanitize, hideAuthor: true });
    const props = parse(html).properties;
    const [cite] = props['in-reply-to'];
    assert.deepEqual(cite.type, ['h-cite']);
    assert.deepEqual(cite.properties.url, ['https://grace.example/posts/compilers']);
    assert.equal(cite.properties.author[0].properties.name[0], 'Grace Hopper');
    assert.equal(props.author[0].properties.name[0], 'Ada Lovelace');
    assert.match(html, /class="post-header".*Grace Hopper/s);
  });

  it('renders likes, reposts and RSVPs', () => {
    assert.deepEqual(parse(render(fixtures.like)).properties['like-of'], ['https://grace.example/posts/compilers']);
    assert.deepEqual(parse(render(fixtures.repost)).properties['repost-of'], ['https://grace.example/posts/nanoseconds']);
    const rsvp = parse(render(fixtures.rsvp)).properties;
    assert.deepEqual(rsvp.rsvp, ['yes']);
    assert.deepEqual(rsvp['in-reply-to'], ['https://grace.example/events/meetup']);
  });

  it('renders check-in, location and event times', () => {
    const checkin = parse(render(fixtures.checkin)).properties;
    assert.deepEqual(checkin.checkin[0].type, ['h-card']);
    assert.deepEqual(checkin.checkin[0].properties.latitude, ['50.37']);
    assert.deepEqual(checkin.location[0].type, ['h-geo']);
    const event = parse(render(fixtures.event)).properties;
    assert.deepEqual(event.start, ['2026-02-01T18:00:00Z']);
    assert.deepEqual(event.end, ['2026-02-01T21:00:00Z']);
    assert.equal(event.location[0].properties.name[0], 'The Harbour Inn');
  });

  it('renders responses as h-cites and never renders a comment as HTML', () => {
    const html = render(fixtures.withResponses);
    const props = parse(html).properties;
    assert.equal(props.like[0].properties.author[0].properties.name[0], 'Grace Hopper');
    assert.deepEqual(props.like[0].properties.url, ['https://grace.example/likes/9']);
    assert.equal(props.comment[0].properties.content[0], 'Lovely');
    assert.deepEqual(props.mention[0].properties.name, ['A post that mentions this']);
    assert.doesNotMatch(html, /onerror/);
    assert.doesNotMatch(render(fixtures.withResponses, { compact: true }), /p-comment/);
  });

  it('drops javascript: URLs', () => {
    const entry = { ...fixtures.like, properties: { ...fixtures.like.properties, 'like-of': ['javascript:alert(1)'] } };
    assert.doesNotMatch(render(entry), /javascript:/);
  });

  it('uses the fallback author only when the entry has none, hidden with hideAuthor', () => {
    const author = { name: 'Grant', url: 'https://grant.codes/', photo: 'https://grant.codes/me.jpg' };
    assert.match(render(fixtures.repost, { author }), /<a class="p-author h-card" href="https:\/\/grant.codes\/">Grant/);
    assert.doesNotMatch(render(fixtures.note, { author }), /Grant/);

    const hidden = render(fixtures.repost, { author, hideAuthor: true });
    assert.equal(hidden.match(/p-author h-card/g)?.length, 1);
    assert.match(hidden, /<span class="p-author h-card" hidden="">/);
    assert.deepEqual(parse(hidden).properties.author[0].properties.name, ['Grant']);
  });

  it('drops empty content, as Microsub likes and reposts carry', () => {
    const entry = { ...fixtures.like, properties: { ...fixtures.like.properties, content: [{ html: '', value: '' }] } };
    const html = render(entry);
    assert.doesNotMatch(html, /e-content|post-content/);
  });

  it('renders a converted jf2 item', () => {
    const props = parse(render(jf2ToMf2(fixtures.jf2Reply))).properties;
    assert.equal(props['in-reply-to'][0].properties.name[0], 'Compilers are for people');
    assert.equal(props.author[0].properties.name[0], 'Ada Lovelace');
  });

  it('marks collapsible content and keeps markup it did not render', () => {
    assert.match(render(fixtures.note, { sanitize, collapsible: true }), /class="post-content" data-collapsible=""/);

    const element = document.createElement('grantcodes-post') as GrantCodesPost;
    element.innerHTML = '<article class="h-entry"><p class="e-content">Server markup</p></article>';
    document.body.append(element);
    mounted.push(element);
    assert.equal(element.querySelector('.e-content')?.textContent, 'Server markup');
  });
});
