import { expect, userEvent, waitFor } from 'storybook/test';
import { jf2ToMf2, type Mf2Item, type PostOptions } from '../../mf2.js';
import * as fixtures from '../../test-utils/mf2-fixtures.js';
import type { GrantCodesPost } from './post.component.js';
import './post.js';

// The fixtures are trusted, so the stories pass their HTML through unchanged.
const sanitize = (markup: string) => markup;

const renderPost = (entry: Mf2Item, options: PostOptions = {}, flat = false) => {
  const post = document.createElement('grantcodes-post') as GrantCodesPost;
  post.style.maxInlineSize = '36rem';
  post.options = { sanitize, ...options };
  post.flat = flat;
  post.entry = entry;
  return post;
};

const meta = {
  title: 'Components/Post',
  component: 'grantcodes-post',
  parameters: {
    docs: {
      description: {
        component:
          'An mf2 entry as a card. Set `options` then `entry`; the Astro Post renderer writes the same markup on the server. All microformats are in light DOM.',
      },
    },
  },
};

export default meta;

export const Note = { render: () => renderPost(fixtures.note) };

export const Article = { render: () => renderPost(fixtures.article) };

/** List view: an article shows its summary and a link to the full post. */
export const ArticleCompact = { render: () => renderPost(fixtures.article, { compact: true }) };

export const Photos = { render: () => renderPost(fixtures.photo) };

/** Four photos form a 2×2 square. */
export const FourPhotos = {
  render: () =>
    renderPost({
      ...fixtures.photo,
      properties: { ...fixtures.photo.properties, photo: [1, 2, 3, 4].map((n) => `https://picsum.photos/seed/four-${n}/800/800`) },
    }),
};

/** An embedded `h-cite` renders as a compact post inside the context band. */
export const ReplyWithCitation = { render: () => renderPost(fixtures.reply) };

/** A bare URL context, and a post without an author falling back to `options.author`. */
export const Repost = {
  render: () => renderPost(fixtures.repost, { author: { name: 'Grant Richmond', url: 'https://grant.codes/' } }),
};

/** `hideAuthor`: the author's `p-author h-card` stays in the markup for parsers but is not shown. */
export const HiddenAuthor = {
  render: () =>
    renderPost(fixtures.repost, {
      author: { name: 'Grant Richmond', url: 'https://grant.codes/' },
      hideAuthor: true,
    }),
};

export const Like = { render: () => renderPost(fixtures.like) };

export const Rsvp = { render: () => renderPost(fixtures.rsvp) };

export const Event = { render: () => renderPost(fixtures.event) };

export const Responses = { render: () => renderPost(fixtures.withResponses) };

/** Compact posts show response counts in the footer instead. */
export const ResponseCounts = { render: () => renderPost(fixtures.withResponses, { compact: true }) };

/** Long content is clipped behind "Show more"; focusing a link inside it expands it too. */
export const Collapsible = {
  render: () =>
    renderPost(
      {
        ...fixtures.note,
        properties: {
          ...fixtures.note.properties,
          content: [
            {
              html: Array.from(
                { length: 12 },
                (_, n) => `<p>Paragraph ${n + 1} of a long post, with <a href="#p${n}">a link</a> to tab into.</p>`,
              ).join(''),
              value: 'A long post',
            },
          ],
        },
      },
      { collapsible: true },
    ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const body = canvasElement.querySelector<HTMLElement>('.post-content__body')!;
    const toggle = canvasElement.querySelector<HTMLElement>('.post-content__toggle')!;
    await waitFor(() => expect(toggle).toBeVisible());
    await expect(body).toHaveAttribute('data-clipped');
    const button = toggle.querySelector('button')!;
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(button);
    await waitFor(() => expect(body).not.toHaveAttribute('data-clipped'));
    await expect(toggle.querySelector('button')).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle.querySelector('button')).toHaveTextContent('Show less');
  },
};

/** A Microsub jf2 item converted with `jf2ToMf2`, its `refs` becoming the citation. */
export const FromJf2 = { render: () => renderPost(jf2ToMf2(fixtures.jf2Reply)) };

/** `flat` drops the card frame. */
export const FlatPost = {
  render: () => {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'padding: 1rem; background: var(--g-color-background-subtle);';
    wrapper.append(renderPost(fixtures.note, {}, true));
    return wrapper;
  },
};
