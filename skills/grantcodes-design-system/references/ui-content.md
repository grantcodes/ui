# Structured content components

Use these for fixed content patterns; compose Card/Container/native HTML when the structure doesn't fit. In Astro prefer the corresponding block from the [catalogue](catalogue.md): blocks take objects/arrays and write the markup below for you.

Each section gives an exact register import and minimum HTML. Hero, MediaText and the section blocks are HTML-first: you write the content as children and `styles/all.css` styles it. Map and Countdown render from props: set arrays as properties, or JSON in attributes. None of these supplies custom events or declared parts.

## Hero

Import `@grantcodes/ui/components/hero/hero.js`; in React use the tag directly.

```html
<grantcodes-hero size="md" align="center">
  <h1>Build together</h1>
  <p>Tools for local teams</p>
  <grantcodes-button><a href="/projects">Explore</a></grantcodes-button>
  <img slot="media" src="/team.jpg" alt="Neighbours planting a garden" />
</grantcodes-hero>
```

A composite: you write the heading, text and actions as children, and they stack in order, vertically centred. Props: size sm/md/lg (md), align start/center (start), variant brand/plain (brand: flat brand surface; plain: page background). A `slot="media"` child sits beside the text on wide screens (the heading steps down one size) and below it on narrow ones; a `slot="background"` child (such as grantcodes-shape) fills the area behind. Works without JS. Write an h1: use an appropriate page heading hierarchy, not multiple decorative h1s. Alternatives: Cta for an in-page call to action, MediaText for paired media. Tokens include `--g-color-background-primary-knockout`, `--g-color-content-primary-knockout`, `--g-typography-h1-font`, `--g-spacing-2xl`.

## Section blocks

Cta, FeatureList, Stats, LogoCloud, Testimonials, Pricing, Newsletter and MediaText are CSS-only, HTML-first sections: you write a heading, an optional lead `<p>` and the block's content (a list, form or button group) inside the tag, and the tag lays it out. They need no JS and no data props. They share one layout: content held to 1200px, `--g-spacing-3xl` vertical padding, the heading at `--g-typography-h3-font` and the lead at `--g-typography-body-lg-font`. `align="start|center"` (start) aligns the heading, text and content (MediaText has none); `variant="page|raised|brand"` sets the surface (page is transparent, raised `--g-color-background-default`, brand `--g-color-background-primary-knockout` with knockout text; Newsletter defaults to brand). Primary buttons invert to `--g-color-content-primary-knockout` on a brand section or brand Hero; cards inside keep their own colours. The old `heading`, `subtitle`, `items`, `logos`, `tiers`, `actions`, `center` and newsletter form props are gone.

## Cta

Import `@grantcodes/ui/components/cta/cta.js` (optional: the tag only styles).

```html
<grantcodes-cta align="center" variant="brand">
  <h2>Join the project</h2>
  <p>Help your neighbourhood.</p>
  <grantcodes-button-group variant="spaced">
    <grantcodes-button><a href="/join">Join</a></grantcodes-button>
    <grantcodes-button variant="ghost" color="inherit"><a href="/about">Learn more</a></grantcodes-button>
  </grantcodes-button-group>
</grantcodes-cta>
```

A heading, paragraphs and a button group (or one button), spaced apart. There is no eyebrow. Tokens: section tokens above.

## FeatureList

Import `@grantcodes/ui/components/feature-list/feature-list.js`.

```html
<grantcodes-feature-list columns="3">
  <h2>Included</h2>
  <ul>
    <li>
      <grantcodes-icon aria-hidden="true"><svg …></svg></grantcodes-icon>
      <h3><a href="/privacy">Private projects</a></h3>
      <p>Invite your team.</p>
    </li>
  </ul>
</grantcodes-feature-list>
```

A `<ul>` of features, each an optional icon, a heading and a description. `columns` (3; 1–4) is the most per row, fewer when narrow. A link in an item's heading covers the whole item. The icon is a plain glyph in `--g-color-content-primary`, not a tile. Alternatives: a plain list, or Cards for richer content.

## Stats

Import `@grantcodes/ui/components/stats/stats.js`.

```html
<grantcodes-stats columns="4">
  <h2>Our impact</h2>
  <dl>
    <div><dt>Projects</dt><dd>42</dd><dd>This year</dd></div>
  </dl>
</grantcodes-stats>
```

A `<dl>` of groups: the label (`<dt>`), the value (first `<dd>`, shown large above the label at `--g-typography-h3-font`, read after it) and optional context (a second `<dd>`). `columns` (4; 1–6). The value is display text. Alternative: SplitBar for proportions, a table for comparisons.

## LogoCloud

Import `@grantcodes/ui/components/logo-cloud/logo-cloud.js`.

```html
<grantcodes-logo-cloud>
  <p>Partners</p>
  <ul>
    <li><a href="/partners/example"><img src="/example.svg" alt="Example" /></a></li>
  </ul>
</grantcodes-logo-cloud>
```

An optional label paragraph and a `<ul>` of logos. Linked logos are greyscale and faded until hovered or focused; unlinked ones show in colour. Give each image useful alt text and check image rights. Alternative: Gallery for photos with captions.

## Testimonials

Import `@grantcodes/ui/components/testimonials/testimonials.js` and `person/person.js`.

```html
<grantcodes-testimonials layout="cards">
  <h2>From our community</h2>
  <ul>
    <li>
      <figure>
        <blockquote><p>Easy to collaborate.</p></blockquote>
        <figcaption><grantcodes-person name="Ada" company="Example" size="small"></grantcodes-person></figcaption>
      </figure>
    </li>
  </ul>
</grantcodes-testimonials>
```

A `<ul>` of `<figure>`s, each drawn as a card: a `<blockquote>` (quote marks added) and a `<figcaption>` under a divider. `layout` is `cards` (a grid) or `list` (one readable column). Keep quotes as text.

## Pricing

Import `@grantcodes/ui/components/pricing/pricing.js`.

```html
<grantcodes-pricing>
  <h2>Plans</h2>
  <ul>
    <li data-highlighted>
      <h3>Community</h3>
      <p><strong>Free</strong> / month</p>
      <p>For small groups.</p>
      <ul>
        <li>Shared projects</li>
        <li data-excluded>Custom domain</li>
      </ul>
      <grantcodes-button block><a href="/join">Start</a></grantcodes-button>
    </li>
  </ul>
</grantcodes-pricing>
```

A `<ul>` of tier cards: a heading, the price line (the price in `<strong>`), an optional description, a `<ul>` of features and a button at the bottom. `data-highlighted` gives one tier a heavier `--g-color-border-primary` border. Features get a check; `data-excluded` ones get a dash and are announced as "Not included" (CSS generated-content alt text). No billing toggle or checkout logic. Alternative: a table for detailed comparisons.

## Newsletter

Import `@grantcodes/ui/components/newsletter/newsletter.js`.

```html
<grantcodes-newsletter>
  <h2>Stay informed</h2>
  <p>Monthly news, no spam.</p>
  <form action="/subscribe" method="post">
    <label for="newsletter-email">Email address</label>
    <input id="newsletter-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required />
    <grantcodes-button><button type="submit">Subscribe</button></grantcodes-button>
  </form>
  <small>Unsubscribe at any time.</small>
</grantcodes-newsletter>
```

Your own native form: the label is visually hidden, and the field and button share a row (stacked under 480px). A `<small>` after the form is the disclaimer. Supply a real endpoint with server validation and abuse protection. Defaults to `variant="brand"`. Alternative: FormField composition for custom fields or consent.

## MediaText

Import `@grantcodes/ui/components/media-text/media-text.js`; in React use the tag directly.

```html
<grantcodes-media-text variant="raised">
  <img slot="media" src="/space.jpg" alt="Workshop benches" width="800" height="600" loading="lazy" />
  <h2>Our space</h2>
  <p>Room to build together</p>
  <grantcodes-button><a href="/visit">Visit</a></grantcodes-button>
</grantcodes-media-text>
```

A light-DOM composite: you write the heading, text and actions, and the image or video with `slot="media"` (your own `<video>` can carry captions). Props: `reverse` (false; media after the text) and `variant`. Media sits beside the text from 48rem and above it on narrower screens; the text stays vertically centred. Works without JS. Alternative: Hero for the page introduction. Tokens: `--g-border-radius-md` plus section tokens.

## Map

Import `@grantcodes/ui/components/map/map.js`; React: **MapEmbed**.

```html
<grantcodes-map lat="51.5" lng="-0.12" zoom="14" label="Workshop location" directions="https://www.openstreetmap.org/" height="20rem"></grantcodes-map>

<grantcodes-map label="Check-ins" cooperative markers='[{"lat":41.61,"lng":2.29,"label":"Ada at Granollers"},{"lat":41.39,"lng":2.17}]'></grantcodes-map>

<grantcodes-map label="Check-ins">
  <grantcodes-map-marker lat="41.39" lng="2.17">
    <grantcodes-popover>
      <button slot="trigger" type="button" aria-label="Check-in by Ada"><grantcodes-avatar name="Ada Lovelace" size="small"></grantcodes-avatar></button>
      <div slot="panel">Ada checked in at Barcelona.</div>
    </grantcodes-popover>
  </grantcodes-map-marker>
</grantcodes-map>
```

A light-DOM primitive. lat/lng are strings, zoom defaults 14 (use 1–19), label (default Map) names the map canvas, height accepts a CSS length (it sets `--g-map-height`). `directions` is the URL of a "Get directions" link below the map. `cooperative` (off by default) lets the page scroll over the map: Ctrl/⌘ + scroll zooms and touch needs two fingers; turn it on for maps inside scrolling feeds. Renders OpenStreetMap raster tiles with MapLibre GL, loaded with a dynamic `import()` only when the element nears the viewport, and removed again when it is far off-screen (browsers cap live WebGL contexts at about 16); the reserved height stays, so nothing shifts. Without coordinates and without markers renders nothing. With no markers, MapLibre's default pin marks lat/lng. Changing lat/lng/zoom later eases the view. The compact OSM attribution is required by the licence: it shows expanded, then collapses to an (i) button on first interaction or after five seconds. Tiles come from tile.openstreetmap.org: consider consent/CSP (`img-src`/`connect-src` for the tiles, `worker-src blob:`) and provide a textual address/link alternative.

There are two kinds of marker, and a map can mix them: `markers` for MapLibre's standard pin with an optional text popup, and `grantcodes-map-marker` children for your own markup (an empty one shows nothing). `markers` is an array (JSON in the attribute) of `{ lat, lng, label? }`; each becomes a MapLibre marker, and a label names it and opens as a text popup on click. Markers without valid coordinates are skipped. Replacing the array replaces the markers. Without lat/lng on the map, the view fits all markers with padding, stopping at zoom 12 for a single marker, and re-fits when the markers change. For rich markers, write `grantcodes-map-marker` children (registered with the map) with `lat` and `lng` (numbers or strings): the map centres each on its point (set the tag's `transform` to move the anchor, e.g. `translate(-50%, -100%)` for a pin) and keeps it there as the map moves, follows children added, removed or re-pointed later (React re-renders included), counts them when fitting, and drops MapLibre's centre pin. The tag holds your markup and stays a child of the map: your CSS, event handlers, focus rings and a `grantcodes-popover` inside work (its panel opens in the top layer, above the map), and they are tabbed to in DOM order after the map canvas and before the directions link. Give each a real control with an accessible name. They are hidden until the map is live. `directions-url` and `cooperative-gestures` became `directions` and `cooperative`. Before JS runs the element holds its height (set `--g-map-height` inline to match a custom height). Placed directly in a `grantcodes-card`, it runs edge to edge and drops its own border and radius (it reads `--g-card-padding`, like the gallery). Browser APIs require client-only handling in Astro. Hooks: `--g-map-filter` (applied to the tile canvas only, not markers; dims the tiles by default under `prefers-color-scheme: dark`; reset.css sets it for `.dark`/`.light`), `--g-map-height` (default 21rem), plus `--g-color-border-default`, `--g-border-radius-md`.

## Countdown

Import `@grantcodes/ui/components/countdown/countdown.js`; React: Countdown.

```html
<grantcodes-countdown target="2030-06-01T12:00:00Z" ended="The event has started!" labels='{"days":"días"}'></grantcodes-countdown>
```

A primitive that renders in the browser. target is an ISO datetime including timezone. `labels` is an object (JSON in the attribute) with days/hours/minutes/seconds; missing ones stay English. `ended` is the message once the target passes; `seconds` (false) adds a seconds unit and ticks every second rather than every minute. The old days-label/hours-label/minutes-label/seconds-label, past-message and show-seconds attributes are gone. No finish event or slot. Missing target renders nothing; invalid date is not validated. Give the event date visibly outside the timer and avoid per-second live announcements. Browser lifecycle means Astro's block uses client-only. Tokens: `--g-color-content-default`, `--g-color-content-subtle`, `--g-typography-h1-font-size`, `--g-spacing-lg`.
