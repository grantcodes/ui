# Posts (microformats2)

Render IndieWeb posts as cards that carry microformats2 (`h-entry`, `h-card`, `h-cite`). Everything is light DOM, so mf2 parsers see every class. `grantcodes-post` styles the post markup; it renders that markup itself from an `entry`, or wraps the same markup written on the server by the Astro `Post`.

## Renderers (preferred)

Pass a parsed mf2 item (`{ type, properties }`) to `Post`. It renders `<article class="h-entry">` around a `grantcodes-card` with header, contexts, media, content, details, responses and footer.

```astro
---
import { Post, jf2ToMf2 } from '@grantcodes/astro/post'
---
<Post entry={entry} options={{ compact: true, sanitize, categoryHref: (name) => `/tags/${name}` }}>
  <Fragment slot="media"><MyGallery photos={entry.properties.photo} /></Fragment>
</Post>
```

```js
import '@grantcodes/ui/components/post/post.js'
import { jf2ToMf2 } from '@grantcodes/ui/mf2'

const post = document.createElement('grantcodes-post')
post.options = { collapsible: true, sanitize } // before entry; functions only as a property
post.entry = jf2ToMf2(item)
```

`grantcodes-post` (any framework, React included: set the properties) takes `entry` (an mf2 item, or JSON in the attribute), `options` and `flat`. It has no section overrides, actions or `citationActions`; for those, render on the server with the Astro `Post`, or write the markup yourself inside a `grantcodes-post` (see below). The React `Post`/`Entry*` renderers are gone.

- **Options** (`PostOptions` from `@grantcodes/ui/mf2`):
  - `compact`: list view. Articles show `p-summary` plus "Read full post", responses are hidden, and the footer shows response counts.
  - `collapsible`: clip long content behind "Show more".
  - `sanitize(html)`: required for `content` HTML; without it the plain-text value renders.
  - `formatDate(iso)`: defaults to relative ("2 days ago", absolute after a week).
  - `categoryHref(name)`: without it categories render as text.
  - `author`: footer `h-card` for entries without an author.
  - `hideAuthor`: keep the author's `p-author h-card` (with `u-url`/`u-photo`) as a `hidden` element for parsers, with no avatar row or "by …" footer item. Citations still show their author.
  - `headingLevel`: for an article's `p-name`; default 2.
- **Sections (Astro):** `EntryHeader`, `EntryContexts`, `EntryMedia`, `EntryContent`, `EntryDetails`, `EntryFooter`, `EntryResponses` — each takes `{ entry, options }` and can be used alone inside a `grantcodes-post`. `EntryHeader`'s default slot renders as the meta line under the author name; `EntryContent`'s renders after the content.
- **Replacing a section (Astro):** a named slot of the same name (`header`, `contexts`, `media`, `content`, `details`, `responses`, `footer`). To leave a section out, compose the `Entry*` sections yourself.
- **Actions (Astro):** the `actions` slot goes in the card footer after the post footer.
- **Flat:** `flat` drops the card frame.
- **Citations:** embedded citations (a context property holding an `h-cite`) render as nested compact `h-cite` posts.
- **jf2:** `jf2ToMf2()` converts Microsub items, turning `refs`/`references` into citations.

## Trust boundaries

- `content` HTML renders only through the caller's `sanitize`. Comments and mentions always render as plain text.
- URLs pass through `safeUrl`: only http(s), mailto and relative URLs are kept; `javascript:` and other schemes are dropped.

## Markup

Both renderers write the same markup inside `grantcodes-post`, which scopes its styles to these classes (write them yourself for a custom layout):

| Class | Holds | Notes |
| --- | --- | --- |
| `post-header` > `post-header__text` > `post-header__name`, `post-header__meta` | An avatar, then the author and a meta line | Also used for comments |
| `post-context` (`data-type` reply, rsvp, like, repost, bookmark, quotation) > `post-context__line` (icon + `post-context__label`), then a nested citation | What the entry responds to | Edge-to-edge band inside a card |
| `post-title` | An `h1`–`h6` with the `p-name` | h3 size whatever the level |
| `post-content` (`data-collapsible`) > `post-content__body`, then a hidden `post-content__toggle` holding a Show more button | The content | With JS, a collapsible body that overflows clips after 10 lines and shows the toggle; focusing inside expands it; without JS it stays fully visible |
| `post-responses` (`data-variant="faces"` for likes) > `post-responses__heading`, `post-responses__items` | One group of responses | Full-width section under a divider inside a card |
| `post-footer` | Date, author, counts, categories, syndication | Dot separators between children; place it in the card's `footer` slot |

The `grantcodes-post-*` tags are gone. A `grantcodes-post` without `entry` renders nothing of its own: it only adds collapse to the markup inside it.

Media renders in `grantcodes-gallery` (`--g-gallery-columns` set inline; plain `<img class="u-photo">` children). Edge-to-edge sections and the gallery read `--g-card-padding`, which `grantcodes-card` sets on its content, so they only bleed inside a card.

The header shows the author only when the entry has one (hidden with `hideAuthor`); a `header` slot (Astro) replaces it. Page styles reach the content (`e-content`, paragraphs), so content typography is the consumer's.
