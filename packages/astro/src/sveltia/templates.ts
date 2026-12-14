// Preview markup for each block, matching packages/astro/src/blocks/*.astro. Written with HTM in
// React terms (className, htmlFor, dangerouslySetInnerHTML) because Sveltia renders previews with
// React. test/sveltia.test.js renders both from the same data and fails if they drift.
import { iconSvg, safeHref } from '../blocks/helpers.ts'

/** HTM's tagged template, bound to an h function. */
export type Html = (strings: TemplateStringsArray, ...values: unknown[]) => unknown

export interface PreviewContext {
  html: Html
  /** Markdown to HTML, as the Astro text block renders it. */
  markdown: (source: string) => string
  /** The block's key path in the entry, e.g. `blocks.2`, for click-to-edit. */
  path: string
}

/** A field value in CMS form data: every field is optional. */
export type Field = string | number | boolean | null | undefined | Field[] | Block

/** One block's data, as the CMS holds it. */
export interface Block {
  [key: string]: Field
}

export type BlockPreview = (block: Block, context: PreviewContext) => unknown

const isBlock = (value: unknown): value is Block => typeof value === 'object' && value !== null && !Array.isArray(value)
const list = (value: unknown): Block[] => (Array.isArray(value) ? value.filter(isBlock) : [])
const object = (value: unknown): Block => (isBlock(value) ? value : {})
const text = (value: unknown) => (value == null ? '' : String(value))

export const blockPreviews: Record<string, BlockPreview> = {
  hero: (b, { html, path }) => html`
    <grantcodes-hero id=${b.id || undefined} size=${b.size || undefined} align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      <h1 data-key-path=${`${path}.title`}>${b.title}</h1>
      ${b.subtitle && html`<p data-key-path=${`${path}.subtitle`}>${b.subtitle}</p>`}
      ${b.button && b.href && html`<grantcodes-button data-key-path=${`${path}.button`}><a href=${b.href}>${b.button}</a></grantcodes-button>`}
      ${b.image && html`<img slot="media" src=${b.image} alt="" data-key-path=${`${path}.image`} />`}
      ${b.shape && html`<grantcodes-shape slot="background" corner=${object(b.shape).corner || undefined} seed=${object(b.shape).seed ?? undefined} animated=${object(b.shape).animated || undefined}></grantcodes-shape>`}
    </grantcodes-hero>
  `,

  text: (b, { html, markdown, path }) => html`
    <div className="block-text" data-key-path=${path}>
      <grantcodes-container width="prose" dangerouslySetInnerHTML=${{ __html: markdown(text(b.content)) }}></grantcodes-container>
    </div>
  `,

  gallery: (b, { html, path }) => {
    const figures = list(b.images).map(
      (image, index) => html`
        <figure data-key-path=${`${path}.images.${index}`}>
          <img src=${image.src} alt=${image.alt || ''} loading="lazy" />
          ${image.caption && html`<figcaption>${image.caption}</figcaption>`}
        </figure>
      `,
    )
    return b.filmstrip
      ? html`<div className="block-gallery block-gallery--filmstrip" data-key-path=${path}><grantcodes-gallery variant="filmstrip">${figures}</grantcodes-gallery></div>`
      : html`<div className="block-gallery" data-key-path=${path}><grantcodes-container width="wide"><grantcodes-gallery>${figures}</grantcodes-gallery></grantcodes-container></div>`
  },

  accordion: (b, { html, path }) => html`
    <div className="block-accordion" data-key-path=${path}>
      <grantcodes-container width="prose">
        <grantcodes-accordion>
          ${list(b.items).map(
            (item, index) => html`
              <details data-key-path=${`${path}.items.${index}`}>
                <summary>${item.title}</summary>
                ${item.htmlContent != null ? html`<div dangerouslySetInnerHTML=${{ __html: item.htmlContent }}></div>` : html`<p>${item.content ?? ''}</p>`}
              </details>
            `,
          )}
        </grantcodes-accordion>
      </grantcodes-container>
    </div>
  `,

  cards: (b, { html, path }) => {
    const card = (c: Block) => html`
      <grantcodes-card>
        ${c.image && html`<img slot="header" src=${c.image} alt="" loading="lazy" className="block-cards__image" />`}
        <h3 className="block-cards__title">${c.title}</h3>
        ${c.description && html`<p className="block-cards__description">${c.description}</p>`}
      </grantcodes-card>
    `
    return html`
      <div className="block-cards" data-key-path=${path}>
        <grantcodes-container width="wide">
          <div className="block-cards__grid">
            ${list(b.cards).map((c, index) =>
              c.href
                ? html`<a href=${c.href} className="block-cards__link" data-key-path=${`${path}.cards.${index}`}>${card(c)}</a>`
                : html`<div className="block-cards__link" data-key-path=${`${path}.cards.${index}`}>${card(c)}</div>`,
            )}
          </div>
        </grantcodes-container>
      </div>
    `
  },

  cta: (b, { html, path }) => html`
    <grantcodes-cta align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      <h2 data-key-path=${`${path}.heading`}>${b.heading}</h2>
      ${b.text && html`<p data-key-path=${`${path}.text`}>${b.text}</p>`}
      ${
        list(b.actions).length > 0 &&
        html`
          <grantcodes-button-group variant="spaced" data-key-path=${`${path}.actions`}>
            ${list(b.actions).map(
              (action, index) => html`
                <grantcodes-button variant=${index ? 'ghost' : undefined} color=${index ? 'inherit' : undefined}>
                  <a href=${safeHref(text(action.href))}>${action.label}</a>
                </grantcodes-button>
              `,
            )}
          </grantcodes-button-group>
        `
      }
    </grantcodes-cta>
  `,

  'feature-list': (b, { html, path }) => html`
    <grantcodes-feature-list columns=${b.columns ?? undefined} align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      ${b.heading && html`<h2 data-key-path=${`${path}.heading`}>${b.heading}</h2>`}
      ${b.subtitle && html`<p data-key-path=${`${path}.subtitle`}>${b.subtitle}</p>`}
      <ul>
        ${list(b.items).map((item, index) => {
          const svg = iconSvg(text(item.icon))
          return html`
            <li data-key-path=${`${path}.items.${index}`}>
              ${svg && html`<grantcodes-icon aria-hidden="true" dangerouslySetInnerHTML=${{ __html: svg }}></grantcodes-icon>`}
              <h3>${item.href ? html`<a href=${item.href}>${item.title}</a>` : item.title}</h3>
              ${item.description && html`<p>${item.description}</p>`}
            </li>
          `
        })}
      </ul>
    </grantcodes-feature-list>
  `,

  stats: (b, { html, path }) => html`
    <grantcodes-stats columns=${b.columns ?? undefined} align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      ${b.heading && html`<h2 data-key-path=${`${path}.heading`}>${b.heading}</h2>`}
      <dl>
        ${list(b.items).map(
          (item, index) => html`
            <div data-key-path=${`${path}.items.${index}`}>
              <dt>${item.label}</dt>
              <dd>${item.value}</dd>
              ${item.context && html`<dd>${item.context}</dd>`}
            </div>
          `,
        )}
      </dl>
    </grantcodes-stats>
  `,

  'logo-cloud': (b, { html, path }) => html`
    <grantcodes-logo-cloud align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      ${b.heading && html`<p data-key-path=${`${path}.heading`}>${b.heading}</p>`}
      <ul>
        ${list(b.logos).map((logo, index) => {
          const image = html`<img src=${logo.src} alt=${logo.alt ?? logo.name} loading="lazy" />`
          return html`<li data-key-path=${`${path}.logos.${index}`}>${logo.href ? html`<a href=${logo.href}>${image}</a>` : image}</li>`
        })}
      </ul>
    </grantcodes-logo-cloud>
  `,

  // The person renders in the browser; the preview stylesheet labels the empty element instead.
  testimonials: (b, { html, path }) => html`
    <grantcodes-testimonials layout=${b.layout || undefined} align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      ${b.heading && html`<h2 data-key-path=${`${path}.heading`}>${b.heading}</h2>`}
      <ul>
        ${list(b.items).map(
          (item, index) => html`
            <li data-key-path=${`${path}.items.${index}`}>
              <figure>
                <blockquote><p>${item.quote}</p></blockquote>
                <figcaption>
                  <grantcodes-person name=${item.name || undefined} job=${item.role || undefined} company=${item.company || undefined} avatar=${item.avatar || undefined} size="small"></grantcodes-person>
                </figcaption>
              </figure>
            </li>
          `,
        )}
      </ul>
    </grantcodes-testimonials>
  `,

  pricing: (b, { html, path }) => html`
    <grantcodes-pricing align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
      ${b.heading && html`<h2 data-key-path=${`${path}.heading`}>${b.heading}</h2>`}
      ${b.subtitle && html`<p data-key-path=${`${path}.subtitle`}>${b.subtitle}</p>`}
      <ul>
        ${list(b.tiers).map(
          (tier, index) => html`
            <li data-highlighted=${tier.highlighted ? 'true' : undefined} data-key-path=${`${path}.tiers.${index}`}>
              <h3>${tier.name}</h3>
              <p><strong>${tier.price}</strong>${tier.period && ` / ${tier.period}`}</p>
              ${tier.description && html`<p>${tier.description}</p>`}
              <ul>
                ${list(tier.features).map((feature) => html`<li data-excluded=${feature.included ? undefined : 'true'}>${feature.text}</li>`)}
              </ul>
              <grantcodes-button block="true" variant=${tier.highlighted ? undefined : 'outline'}>
                <a href=${object(tier.cta).href}>${object(tier.cta).label}</a>
              </grantcodes-button>
            </li>
          `,
        )}
      </ul>
    </grantcodes-pricing>
  `,

  newsletter: (b, { html, path }) => {
    const id = `newsletter-email-${path.replaceAll('.', '-')}`
    return html`
      <grantcodes-newsletter align=${b.align || undefined} variant=${b.variant || undefined} data-key-path=${path}>
        <h2 data-key-path=${`${path}.heading`}>${b.heading}</h2>
        ${b.text && html`<p data-key-path=${`${path}.text`}>${b.text}</p>`}
        <form action=${b.action} method=${b.method ?? 'post'}>
          <label htmlFor=${id}>Email address</label>
          <input id=${id} type="email" name="email" placeholder=${b.placeholder ?? 'Your email address'} autoComplete="email" required />
          <grantcodes-button><button type="submit">${b.button ?? 'Subscribe'}</button></grantcodes-button>
        </form>
        ${b.disclaimer && html`<small data-key-path=${`${path}.disclaimer`}>${b.disclaimer}</small>`}
      </grantcodes-newsletter>
    `
  },

  'media-text': (b, { html, path }) => {
    const media = object(b.media)
    const cta = object(b.cta)
    return html`
    <grantcodes-media-text reverse=${b.reverse ? 'true' : undefined} variant=${b.variant || undefined} data-key-path=${path}>
      ${
        media.kind === 'video'
          ? html`<video slot="media" src=${media.src} controls preload="metadata" aria-label=${media.alt ?? ''}></video>`
          : html`<img slot="media" src=${media.src} alt=${media.alt ?? ''} />`
      }
      <h2 data-key-path=${`${path}.title`}>${b.title}</h2>
      <p data-key-path=${`${path}.text`}>${b.text}</p>
      ${b.cta && html`<grantcodes-button data-key-path=${`${path}.cta`}><a href=${cta.href}>${cta.label}</a></grantcodes-button>`}
    </grantcodes-media-text>
  `
  },

  // MapLibre does not run in the preview; the preview stylesheet labels the reserved box.
  map: (b, { html, path }) => html`
    <grantcodes-map
      lat=${String(b.lat ?? '')}
      lng=${String(b.lng ?? '')}
      zoom=${b.zoom ?? 14}
      label=${b.label || undefined}
      directions=${b.directionsUrl || undefined}
      height=${b.height || undefined}
      style=${b.height ? `--g-map-height: ${b.height}` : undefined}
      data-key-path=${path}
    ></grantcodes-map>
  `,

  // The time left renders in the browser; the preview stylesheet shows the target instead.
  countdown: (b, { html, path }) => html`
    <grantcodes-countdown
      target=${b.target}
      labels=${JSON.stringify({ days: b.daysLabel, hours: b.hoursLabel, minutes: b.minutesLabel, seconds: b.secondsLabel })}
      ended=${b.pastMessage}
      seconds=${b.showSeconds ? 'true' : undefined}
      data-key-path=${path}
    ></grantcodes-countdown>
  `,
}

/** A note in place of a block type with no preview. */
export const unknownBlock: BlockPreview = (b, { html, path }) =>
  html`<p className="sveltia-unknown-block" data-key-path=${path}>No preview for the "${b.type}" block.</p>`
