import { type ElenaPropObject, html, nothing, unsafeHTML } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { ChevronDown } from '../../icons.js';
import { generateId } from '../../lib/generate-id.js';
import { restoreNested } from '../../lib/restore-nested.js';
import {
  actionLabel,
  all,
  authorOf,
  categoriesOf,
  citationOptions,
  contentOf,
  contextLabels,
  contextsOf,
  displayUrl,
  first,
  formatDateTime,
  formatRelativeDate,
  hasTitle,
  hostOf,
  isArticle,
  type Mf2Author,
  type Mf2Item,
  mediaColumns,
  type PostOptions,
  photoOf,
  placeOf,
  responsesOf,
  text,
  urlOf,
} from '../../mf2.js';
import { contextIcons } from './context-icons.js';
import '../avatar/avatar.js';
import '../button/button.js';
import '../card/card.js';
import '../gallery/gallery.js';
import '../icon/icon.js';

type Template = ReturnType<typeof html>;

// Elena escapes attributes but keeps script URLs, so links from the entry drop them.
const safe = (url: string | undefined) => (url && !/^\s*(javascript|data|vbscript):/i.test(url) ? url : '');
const join = (parts: (Template | typeof nothing | string)[]) => html`${parts}`;

const published = (entry: Mf2Item, options: PostOptions) => {
  const iso = text(first(entry, 'published'));
  if (!iso) return nothing;
  return html`<time class="dt-published" datetime="${iso}">${(options.formatDate ?? formatRelativeDate)(iso)}</time>`;
};

/** A `p-author h-card` that parsers read but the page does not show. */
const hiddenAuthor = (author: Mf2Author) =>
  html`<span class="p-author h-card" hidden><span class="p-name">${author.name}</span>${author.url ? html`<data class="u-url" value="${author.url}"></data>` : nothing}${author.photo ? html`<data class="u-photo" value="${author.photo}"></data>` : nothing}</span>`;

const avatar = (author: Mf2Author | undefined, alt = '') =>
  html`<grantcodes-avatar src="${author?.photo ?? ''}" name="${author?.name ?? ''}" alt="${alt}" size="small"></grantcodes-avatar>`;

const linkOrSpan = (href: string | undefined, className: string, content: Template | string) =>
  href ? html`<a class="${className}" href="${safe(href)}">${content}</a>` : html`<span class="${className}">${content}</span>`;

function header(entry: Mf2Item, options: PostOptions) {
  const author = authorOf(entry);
  if (!author) return nothing;
  if (options.hideAuthor) return hiddenAuthor(author);
  // The explicit u-photo blocks the implied u-url, so state it.
  const card = html`<span class="p-name">${author.name}</span>${author.url ? html`<data class="u-url" value="${author.url}"></data>` : nothing}${author.photo ? html`<data class="u-photo" value="${author.photo}"></data>` : nothing}`;
  return html`<div class="post-header">${avatar(author)}<div class="post-header__text"><div class="post-header__name">${linkOrSpan(author.url, 'p-author h-card', card)}</div></div></div>`;
}

function contexts(entry: Mf2Item, options: PostOptions): Template | typeof nothing {
  const list = contextsOf(entry);
  if (!list.length) return nothing;
  const rsvp = text(first(entry, 'rsvp'));
  const firstRsvp = list.findIndex((context) => context.type === 'rsvp');
  return join(
    list.map(({ type, property, url, citation }, index) => {
      const label =
        type === 'rsvp' && index === firstRsvp
          ? html`RSVPed <span class="p-rsvp">${rsvp}</span> to `
          : html`${contextLabels[type]} `;
      // An embedded citation carries the property itself, so the link must not repeat it.
      const link = citation ? html`<a href="${safe(url)}">${displayUrl(url)}</a>` : html`<a class="${`u-${property}`}" href="${safe(url)}">${displayUrl(url)}</a>`;
      return html`<div class="post-context" data-type="${type}">
        <div class="post-context__line"><grantcodes-icon class="post-context__icon" aria-hidden="true">${unsafeHTML(contextIcons[type])}</grantcodes-icon><span class="post-context__label">${label}${link}</span></div>
        ${citation ? post(citation, citationOptions(options), `u-${property} h-cite`) : nothing}
      </div>`;
    }),
  );
}

/** A gallery with a fixed column count, so the grid is right before any JS runs. */
const gallery = (columns: number, children: Template | Template[]) =>
  html`<grantcodes-gallery style="${`--g-gallery-columns: ${columns}`}">${children}</grantcodes-gallery>`;

function media(entry: Mf2Item) {
  const featured = urlOf(first(entry, 'featured'));
  const photos = all(entry, 'photo').flatMap((value) => photoOf(value) ?? []);
  const video = all(entry, 'video').map(urlOf).filter(Boolean);
  const audio = all(entry, 'audio').map(urlOf).filter(Boolean);
  return join([
    featured ? gallery(1, html`<img class="u-featured" src="${featured}" alt="" />`) : nothing,
    photos.length
      ? gallery(
          mediaColumns(photos.length),
          photos.map(
            (photo) =>
              html`<img class="u-photo" src="${photo.src}" alt="${photo.alt ?? ''}" width="${photo.width ?? ''}" height="${photo.height ?? ''}" loading="lazy" />`,
          ),
        )
      : nothing,
    ...video.map((src) => gallery(1, html`<video class="u-video" src="${src}" controls preload="metadata"></video>`)),
    ...audio.map((src) => gallery(1, html`<audio class="u-audio" src="${src}" controls preload="metadata"></audio>`)),
  ]);
}

function content(entry: Mf2Item, options: PostOptions) {
  const article = isArticle(entry);
  const body = contentOf(entry);
  const summary = text(first(entry, 'summary'));
  const url = urlOf(first(entry, 'url'));
  const preview = Boolean(options.compact && article);
  const level = Math.min(Math.max(Math.round(options.headingLevel ?? 2), 1), 6);

  let inner: Template | undefined;
  if (preview || !body) inner = summary ? html`<p class="p-summary">${summary}</p>` : undefined;
  else if (body.html !== undefined && options.sanitize) inner = html`<div class="e-content">${unsafeHTML(options.sanitize(body.html))}</div>`;
  else inner = html`<p class="e-content">${body.text}</p>`;

  return join([
    hasTitle(entry) ? heading(level, text(first(entry, 'name'))) : nothing,
    inner ? contentBlock(inner, Boolean(options.collapsible && !preview)) : nothing,
    preview && body && url ? html`<grantcodes-button variant="outline"><a href="${safe(url)}">Read full post</a></grantcodes-button>` : nothing,
  ]);
}

const escapeText = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
// Elena has no dynamic tags, so the heading is built from a clamped level and escaped text.
const heading = (level: number, name: string) =>
  html`${unsafeHTML(`<h${level} class="post-title"><span class="p-name">${escapeText(name)}</span></h${level}>`)}`;

/** The body, plus a hidden Show more toggle that collapse() reveals when the body overflows. */
function contentBlock(inner: Template, collapsible: boolean) {
  if (!collapsible) return html`<div class="post-content"><div class="post-content__body">${inner}</div></div>`;
  const id = generateId('post-content');
  return html`<div class="post-content" data-collapsible><div class="post-content__body" id="${id}">${inner}</div><div class="post-content__toggle" hidden><grantcodes-button variant="outline" color="neutral"><button type="button" aria-controls="${id}" aria-expanded="false"><span>Show more</span>${unsafeHTML(ChevronDown)}</button></grantcodes-button></div></div>`;
}

function details(entry: Mf2Item) {
  const start = text(first(entry, 'start'));
  const end = text(first(entry, 'end'));
  const rsvp = text(first(entry, 'rsvp'));
  const place = (property: 'location' | 'checkin') => {
    const found = placeOf(first(entry, property));
    if (!found) return nothing;
    const { type, name, url, latitude, longitude } = found;
    const coordinates = latitude && longitude ? `${latitude}, ${longitude}` : '';
    const inner = html`${type && name ? html`<span class="p-name">${name}</span>` : (name ?? coordinates)}${type && latitude ? html`<data class="p-latitude" value="${latitude}"></data>` : nothing}${type && longitude ? html`<data class="p-longitude" value="${longitude}"></data>` : nothing}`;
    return html`<p>At ${linkOrSpan(url, type ? `p-${property} ${type}` : `p-${property}`, inner)}</p>`;
  };
  return join([
    start ? html`<p>Starts <time class="dt-start" datetime="${start}">${formatDateTime(start)}</time></p>` : nothing,
    end ? html`<p>Ends <time class="dt-end" datetime="${end}">${formatDateTime(end)}</time></p>` : nothing,
    place('location'),
    place('checkin'),
    rsvp && !first(entry, 'in-reply-to') ? html`<p>RSVP: <span class="p-rsvp">${rsvp}</span></p>` : nothing,
  ]);
}

const RESPONSE_COUNTS: [string[], string][] = [
  [['like'], 'likes'],
  [['repost'], 'reposts'],
  [['comment'], 'comments'],
  [['mention', 'webmention'], 'mentions'],
];

function footer(entry: Mf2Item, options: PostOptions) {
  const url = urlOf(first(entry, 'url'));
  const date = published(entry, options);
  const fallback = authorOf(entry) ? undefined : options.author;
  const categories = categoriesOf(entry);
  const syndication = all(entry, 'syndication').map(urlOf).filter(Boolean);
  const counts = options.compact
    ? RESPONSE_COUNTS.flatMap(([keys, label]) => {
        const count = keys.reduce((sum, key) => sum + responsesOf(entry, key).length, 0);
        return count ? [`${count} ${label}`] : [];
      })
    : [];
  const category = (name: string) =>
    options.categoryHref
      ? html`<a href="${safe(options.categoryHref(name))}">#<span class="p-category">${name}</span></a>`
      : html`#<span class="p-category">${name}</span>`;
  return html`<div class="post-footer">
    <span>${actionLabel(entry)} ${url ? html`<a class="u-url" href="${safe(url)}">${date === nothing ? 'Permalink' : date}</a>` : date}</span>
    ${fallback ? (options.hideAuthor ? hiddenAuthor(fallback) : html`<span>by ${linkOrSpan(fallback.url, 'p-author h-card', fallback.name ?? '')}</span>`) : nothing}
    ${counts.map((count) => html`<span>${count}</span>`)}
    ${categories.length ? html`<span>${categories.map((name, index) => html`${index ? ' ' : ''}${category(name)}`)}</span>` : nothing}
    ${syndication.length ? html`<span>Also on ${syndication.map((href, index) => html`${index ? ', ' : ''}<a class="u-syndication" href="${safe(href)}">${hostOf(href)}</a>`)}</span>` : nothing}
  </div>`;
}

const FACES = [
  { key: 'like', title: 'Likes', verb: 'Liked by' },
  { key: 'repost', title: 'Reposts', verb: 'Reposted by' },
  { key: 'bookmark', title: 'Bookmarks', verb: 'Bookmarked by' },
];

/** Likes, reposts and bookmarks as faces; comments and mentions as a list, as plain text only. */
function responses(entry: Mf2Item, options: PostOptions) {
  if (options.compact) return nothing;
  const comments = responsesOf(entry, 'comment');
  const mentions = [...responsesOf(entry, 'mention'), ...responsesOf(entry, 'webmention')];
  const faces = FACES.map((group) => ({ ...group, items: responsesOf(entry, group.key) })).filter(({ items }) => items.length);
  const section = (title: string, count: number, items: Template[], variant = '') =>
    html`<div class="post-responses" data-variant="${variant}"><h3 class="post-responses__heading">${`${title} (${count})`}</h3><div class="post-responses__items">${items}</div></div>`;
  return join([
    ...faces.map(({ key, title, verb, items }) =>
      section(
        title,
        items.length,
        items.map((item) => {
          const author = authorOf(item);
          const label = `${verb} ${author?.name ?? 'someone'}`;
          const href = urlOf(first(item, 'url')) || author?.url;
          // The nested h-card blocks the implied u-url, so state it.
          return html`<a class="${`p-${key} h-cite`}" href="${safe(href ?? '')}" title="${label}">${avatar(author, label)}${href ? html`<data class="u-url" value="${href}"></data>` : nothing}${author ? html`<span class="p-author h-card" hidden><span class="p-name">${author.name}</span>${author.url ? html`<data class="u-url" value="${author.url}"></data>` : nothing}</span>` : nothing}</a>`;
        }),
        'faces',
      ),
    ),
    comments.length
      ? section(
          'Comments',
          comments.length,
          comments.map((item) => {
            const author = authorOf(item);
            const url = urlOf(first(item, 'url'));
            const date = published(item, options);
            return html`<div class="p-comment h-cite"><div class="post-header">${avatar(author)}<div class="post-header__text"><div class="post-header__name">${linkOrSpan(author?.url, 'p-author h-card', html`<span class="p-name">${author?.name ?? 'Someone'}</span>`)}</div>${url ? html`<div class="post-header__meta"><a class="u-url" href="${safe(url)}">${date === nothing ? 'View' : date}</a></div>` : nothing}</div></div><p class="p-content">${contentOf(item)?.text ?? text(first(item, 'name'))}</p></div>`;
          }),
        )
      : nothing,
    mentions.length
      ? section(
          'Mentions',
          mentions.length,
          mentions.map((item) => {
            const url = urlOf(first(item, 'url'));
            return linkOrSpan(url || undefined, 'p-mention h-cite', text(first(item, 'name')) || authorOf(item)?.name || displayUrl(url));
          }),
        )
      : nothing,
  ]);
}

/** One entry as a card; citations render through it too, nested in their context band. */
function post(entry: Mf2Item, options: PostOptions, className: string, flat = false): Template {
  const sections = html`${header(entry, options)}${contexts(entry, options)}${media(entry)}${content(entry, options)}${details(entry)}${responses(entry, options)}<footer slot="footer">${footer(entry, options)}</footer>`;
  return flat
    ? html`<article class="${className}"><grantcodes-card flat>${sections}</grantcodes-card></article>`
    : html`<article class="${className}"><grantcodes-card>${sections}</grantcodes-card></article>`;
}

/** Clips each collapsible body that overflows behind its Show more toggle. */
function collapse(host: HTMLElement) {
  for (const block of host.querySelectorAll<HTMLElement>('.post-content[data-collapsible]')) {
    if (block.closest('grantcodes-post') !== host || block.dataset.ready) continue;
    const body = block.querySelector<HTMLElement>(':scope > .post-content__body');
    const toggle = block.querySelector<HTMLElement>(':scope > .post-content__toggle');
    const button = toggle?.querySelector<HTMLButtonElement>('button');
    if (!body || !toggle || !button) continue;
    block.dataset.ready = '';
    body.dataset.clipped = '';
    const measure = () => {
      if (!('clipped' in body.dataset)) return;
      const overflowing = body.scrollHeight > body.clientHeight + 1;
      body.toggleAttribute('data-overflowing', overflowing);
      toggle.hidden = !overflowing;
    };
    const expand = (expanded: boolean) => {
      body.toggleAttribute('data-clipped', !expanded);
      button.setAttribute('aria-expanded', String(expanded));
      const label = button.querySelector('span');
      if (label) label.textContent = expanded ? 'Show less' : 'Show more';
      if (!expanded) measure();
    };
    button.addEventListener('click', () => expand('clipped' in body.dataset));
    // Tabbing into clipped content shows all of it.
    body.addEventListener('focusin', () => {
      if ('clipped' in body.dataset && 'overflowing' in body.dataset) expand(true);
    });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(measure).observe(body);
    measure();
  }
}

/**
 * A microformats2 entry as a card: author, what it responds to, media, content, event details,
 * responses and a footer of date, categories and syndication. Every mf2 class is in light DOM, so
 * parsers see it.
 *
 * ```js
 * post.options = { sanitize: (html) => DOMPurify.sanitize(html), collapsible: true };
 * post.entry = { type: ['h-entry'], properties: { content: ['Hello'] } };
 * ```
 *
 * Set `options` before `entry`; options holding functions (`sanitize`, `formatDate`,
 * `categoryHref`) can only be set as a property. Without `entry` it renders nothing and only adds
 * collapse to markup already inside it, such as the Astro Post renderer's.
 *
 * @displayName Post
 * @status beta
 */
export class GrantCodesPost extends Elena(HTMLElement) {
  static tagName = 'grantcodes-post';
  static props: (string | ElenaPropObject)[] = [
    { name: 'entry', reflect: false },
    { name: 'options', reflect: false },
    'flat',
  ];

  /**
   * The mf2 item to render, as JSON in the attribute.
   * @property
   */
  entry: Mf2Item | null = null;

  /**
   * Rendering options; see `PostOptions` in `@grantcodes/ui/mf2`.
   * @property
   */
  options: PostOptions = {};

  /**
   * Renders the card without its frame.
   * @property
   */
  flat = false;

  updated() {
    super.updated();
    if (this.entry) restoreNested(this);
    collapse(this);
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  render() {
    if (!this.entry) return undefined;
    return post(this.entry, this.options ?? {}, 'h-entry', this.flat);
  }
}
