# Structured content components

Use these for fixed content patterns; compose Card/Container/native HTML when the structure doesn't fit. In Astro prefer the corresponding block from the [catalogue](catalogue.md): blocks take objects/arrays, whereas these UI components mostly take JSON **strings**. React wrappers have the same UI string contracts.

Each section gives an exact register import and minimum HTML. JSON examples use single-quoted attributes containing valid JSON. In Lit/React use JSON.stringify(data) for these string properties. Malformed JSON is usually swallowed; valid JSON with the wrong shape can still throw. Validate data and safe URLs first. None of these supplies custom events or declared parts. Except Hero, they render from data rather than child markup. Hero and Cta are light-DOM Elena components: load `styles/all.css` for their styles, and set Cta's `actions` as an array property (or JSON in the attribute).

## Hero

Import `@grantcodes/ui/components/hero/hero.js`; in React use the tag directly.

```html
<grantcodes-hero size="md" center>
  <h1>Build together</h1>
  <p>Tools for local teams</p>
  <grantcodes-button href="/projects">Explore</grantcodes-button>
  <img slot="media" src="/team.jpg" alt="Neighbours planting a garden" />
</grantcodes-hero>
```

A composite: you write the heading, text and actions as children, and they stack in order, vertically centred. Props: size sm/md/lg (md), center, variant brand/plain (brand: flat brand surface; plain: page background). A `slot="media"` child sits beside the text on wide screens (the heading steps down one size) and below it on narrow ones; a `slot="background"` child (such as grantcodes-shape) fills the area behind. Works without JS. Write an h1: use an appropriate page heading hierarchy, not multiple decorative h1s. Alternatives: Cta for an in-page call to action, MediaText for paired media. Tokens include `--g-color-background-primary-knockout`, `--g-color-content-primary-knockout`, `--g-typography-h1-font`, `--g-spacing-2xl`.

## Section blocks

Cta, FeatureList, Stats, LogoCloud, Testimonials, Pricing, Newsletter and MediaText share one section layout: the same container edges, `--g-spacing-3xl` vertical padding, an h2 at `--g-typography-h3-font` and a `--g-typography-body-lg-font` lead. They are light-DOM Elena primitives taking `heading` (not `title`) and JSON array props. The boolean `center` (MediaText has none) centres the header; `align` is gone; `variant="page|raised|brand"` sets the surface (page is transparent, raised `--g-color-background-default`, brand `--g-color-background-primary-knockout` with knockout text; Newsletter defaults to brand). Primary buttons invert to `--g-color-content-primary-knockout` on a brand section or brand Hero; cards inside keep their own colours.

## Cta

Import `@grantcodes/ui/components/cta/cta.js`; in React use the tag directly.

```html
<grantcodes-cta heading="Join the project" actions='[{"label":"Join","href":"/join"}]' center>Help your neighbourhood</grantcodes-cta>
```

A primitive: props heading, actions (array of { label, href }; the first is a solid button, the rest ghost buttons that follow the section's text colour), center, variant; the text child is the body copy (in React set `text`). The heading shows before hydration; the actions appear when the script loads. There is no eyebrow. Script URLs are replaced with `#`. Renders h2 and links, not form actions. Use ButtonGroup for actual command buttons. Tokens: section tokens above.

## FeatureList

Import `@grantcodes/ui/components/feature-list/feature-list.js`; React: FeatureList.

```html
<grantcodes-feature-list heading="Included" items='[{"title":"Private projects","description":"Invite your team","icon":"lock","href":"/privacy"}]' columns="3"></grantcodes-feature-list>
```

Properties title/subtitle, items JSON array of { title, description?, icon?, href? }, columns (3 default; choose 1–4). Icon resolves a bundled Lucide kebab-case name; unknown names render no icon. This is not Icon's API. Optional section h2 and item h3; provide meaningful headings/link text. Alternatives: plain list or Cards for richer content. The icon renders as a plain glyph in `--g-color-content-primary`, not a tile. Plus section attributes and tokens.

## Stats

Import `@grantcodes/ui/components/stats/stats.js`; React: Stats.

```html
<grantcodes-stats heading="Our impact" items='[{"label":"Projects","value":"42","context":"This year"}]' columns="4"></grantcodes-stats>
```

Properties heading, items JSON array of { label, value, context? }, columns (4 default; choose 1–6). Value is display text, not a calculated number. Pair every value with a meaningful label/context. Alternative: SplitBar for proportions, table for comparisons. Values use `--g-typography-h3-font`. Plus section attributes and tokens.

## LogoCloud

Import `@grantcodes/ui/components/logo-cloud/logo-cloud.js`; React: LogoCloud.

```html
<grantcodes-logo-cloud heading="Partners" logos='[{"name":"Example","src":"/example.svg","alt":"Example","href":"/partners/example"}]'></grantcodes-logo-cloud>
```

Properties heading and logos JSON array of { name, src, alt?, href? }. Name labels linked logos; alt falls back to name. Check image rights and useful accessible names. Alternative: Gallery for photos/captions. The title is a sentence-case label in `--g-color-content-subtle`. Plus section attributes and tokens.

## Testimonials

Import `@grantcodes/ui/components/testimonials/testimonials.js`; React: Testimonials.

```html
<grantcodes-testimonials heading="From our community" items='[{"quote":"Easy to collaborate","name":"Ada","company":"Example"}]' layout="cards"></grantcodes-testimonials>
```

Properties heading, items JSON array { quote, name, role? (job title), company?, avatar? }, layout cards/list (cards). Composes Card and Person. Keep attribution meaningful and quotes as text; no HTML injection. Alternative: native blockquote for a bespoke testimonial. The quote sits in the card body at `--g-typography-body-lg-font`. Plus section attributes and tokens.

## Pricing

Import `@grantcodes/ui/components/pricing/pricing.js`; React: Pricing.

```html
<grantcodes-pricing heading="Plans" tiers='[{"name":"Community","price":"Free","features":[{"text":"Shared projects","included":true}],"cta":{"label":"Start","href":"/join"},"highlighted":false}]'></grantcodes-pricing>
```

Properties heading/subtitle and tiers JSON array: { name, price, period?, description?, features: [{ text, included }], cta: { label, href }, highlighted? }. Include cta and explicit included booleans; raw UI data does not apply Astro schema defaults. Textual “Not included” accompanies excluded features. No billing/toggle/checkout logic. Alternative: table for detailed comparisons. A highlighted tier gets a heavier `--g-color-border-primary` border; excluded features show a minus icon. Plus section attributes and tokens.

## Newsletter

Import `@grantcodes/ui/components/newsletter/newsletter.js`; React: Newsletter.

```html
<grantcodes-newsletter heading="Stay informed" action="/subscribe" method="post" button="Subscribe" disclaimer="Unsubscribe at any time.">Monthly news, no spam.</grantcodes-newsletter>
```

Properties heading/action, body copy as the text child (or `text`), method get/post (post), placeholder (“Your email address”), button (“Subscribe”), disclaimer. Contains a labelled required native email control named email and native submit button. Supply a real endpoint with server validation/abuse protection; this is not a subscription service. Alternative: FormField composition for custom fields or consent. Defaults to `variant="brand"`. Tokens: `--g-button-color-background`, `--g-button-color-border`, plus section attributes and tokens.

## MediaText

Import `@grantcodes/ui/components/media-text/media-text.js`; in React use the tag directly.

```html
<grantcodes-media-text variant="raised">
  <img slot="media" src="/space.jpg" alt="Workshop benches" width="800" height="600" loading="lazy" />
  <h2>Our space</h2>
  <p>Room to build together</p>
  <grantcodes-button href="/visit">Visit</grantcodes-button>
</grantcodes-media-text>
```

A light-DOM composite: you write the heading, text and actions, and the image or video with `slot="media"` (your own `<video>` can carry captions). Props: `reverse` (false; media after the text) and `variant`. Media sits beside the text from 48rem and above it on narrower screens; the text stays vertically centred. Works without JS. Alternative: Hero for the page introduction. Tokens: `--g-border-radius-md` plus section tokens.

## Map

Import `@grantcodes/ui/components/map/map.js`; React: **MapEmbed**.

```html
<grantcodes-map lat="51.5" lng="-0.12" zoom="14" label="Workshop location" directions="https://www.openstreetmap.org/" height="20rem"></grantcodes-map>

<grantcodes-map label="Check-ins" cooperative markers='[{"lat":41.61,"lng":2.29,"label":"Ada at Granollers"},{"lat":41.39,"lng":2.17}]'></grantcodes-map>
```

A light-DOM primitive. lat/lng are strings, zoom defaults 14 (use 1–19), label (default Map) names the map canvas, height accepts a CSS length (it sets `--g-map-height`). `directions` is the URL of a "Get directions" link below the map. `cooperative` (off by default) lets the page scroll over the map: Ctrl/⌘ + scroll zooms and touch needs two fingers; turn it on for maps inside scrolling feeds. Renders OpenStreetMap raster tiles with MapLibre GL, loaded with a dynamic `import()` only when the element nears the viewport, and removed again when it is far off-screen (browsers cap live WebGL contexts at about 16); the reserved height stays, so nothing shifts. Without coordinates and without markers renders nothing. With no markers, MapLibre's default pin marks lat/lng. Changing lat/lng/zoom later eases the view. The compact OSM attribution is required by the licence: it shows expanded, then collapses to an (i) button on first interaction or after five seconds. Tiles come from tile.openstreetmap.org: consider consent/CSP (`img-src`/`connect-src` for the tiles, `worker-src blob:`) and provide a textual address/link alternative.

`markers` is an array (JSON in the attribute) of `{ lat, lng, label? }`; each becomes a MapLibre marker, and a label names it and opens as a text popup on click. Markers without valid coordinates are skipped. Replacing the array replaces the markers. Without lat/lng on the map, the view fits all markers with padding, stopping at zoom 12 for a single marker, and re-fits when the markers change. `grantcodes-map-marker` and rich marker content are gone; `directions-url` and `cooperative-gestures` became `directions` and `cooperative`. Before JS runs the element holds its height (set `--g-map-height` inline to match a custom height). Placed directly in a `grantcodes-card`, it runs edge to edge and drops its own border and radius (it reads `--g-card-padding`, like the gallery). Browser APIs require client-only handling in Astro. Hooks: `--g-map-filter` (applied to the tile canvas only, not markers; dims the tiles by default under `prefers-color-scheme: dark`; reset.css sets it for `.dark`/`.light`), plus `--g-color-border-default`, `--g-border-radius-md`.

## Countdown

Import `@grantcodes/ui/components/countdown/countdown.js`; React: Countdown.

```html
<grantcodes-countdown target="2030-06-01T12:00:00Z" ended="The event has started!" labels='{"days":"días"}'></grantcodes-countdown>
```

A primitive that renders in the browser. target is an ISO datetime including timezone. `labels` is an object (JSON in the attribute) with days/hours/minutes/seconds; missing ones stay English. `ended` is the message once the target passes; `seconds` (false) adds a seconds unit and ticks every second rather than every minute. The old days-label/hours-label/minutes-label/seconds-label, past-message and show-seconds attributes are gone. No finish event or slot. Missing target renders nothing; invalid date is not validated. Give the event date visibly outside the timer and avoid per-second live announcements. Browser lifecycle means Astro's block uses client-only. Tokens: `--g-color-content-default`, `--g-color-content-subtle`, `--g-typography-h1-font-size`, `--g-spacing-lg`.
