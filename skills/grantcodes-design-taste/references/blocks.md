# Blocks: when, how much, and when not

Design guidance per Astro block and its matching UI component. Props and data shapes live in the `grantcodes-design-system` skill; only design-relevant options are named here.

Section blocks (Cta, FeatureList, Stats, LogoCloud, Testimonials, Pricing, Newsletter, MediaText) share edges, padding and heading scale, and take `align` (`start` default, `center`) and `variant` (`page` default, `raised`, `brand`). Use those two options to build the rhythm described in [page composition](page-composition.md) rather than wrapping blocks in custom backgrounds.

## Hero

- **Use** once per page, as the page introduction. It renders the h1.
- **Fill** the `media` slot with the subject: a product screenshot, a photograph, a short demo. It sits beside the text on wide screens. A text-only Hero should be `size="sm"` or `md`; `lg` with only text becomes a large empty field.
- **Size:** `sm` for inner pages (about, pricing, blog index), `md` for most landings, `lg` only when media fills it.
- **Tone:** `brand` (default) is a flat brand surface, the page's one bold band; `plain` sits on the page background for a light, type-led or portrait hero.
- **Align:** left by default; `center` only for a one-line statement with one action.
- **Copy:** the title names what it is and for whom; the subtitle adds one concrete fact; the button is a verb plus object.
- For the grantcodes personal hero, use `variant="plain"`, a `grantcodes-blob` portrait in the `media` slot and `grantcodes-shape` in the `background` slot ([signatures](signatures.md)). The Hero block's `shape` option adds the shape; `animated` drifts the rings (the starter animates only the homepage hero).
- The Astro `image` prop is decorative (`alt=""`). For meaningful media, pass your own `<img slot="media">` with alt text.

## MediaText

- **Best block for showing the product or place.** Use it for the core workflow, the room, the process. Prefer it to FeatureList when one capability deserves a picture.
- Real media only, with alt text that describes it. Never ship a grey placeholder.
- Two or three in a row, alternating `reverse`, is a rhythm; four or more becomes monotonous. Break the run with a different block or a tone change.
- Keep the text short: one heading, two to four sentences, at most one action.

## FeatureList

- **Use** for three to six secondary, parallel capabilities. More than six belongs in a list or table; one belongs in MediaText.
- **Icons:** leave `icon` out unless each icon makes distinct items faster to scan. Icons render as plain glyphs above the title; six identical-weight icons still read as a template.
- **Columns** should divide the item count: 3 → 3, 4 → 2 or 4, 6 → 3 or 2. A lone item on the last row looks unfinished.
- Item titles are nouns that name the capability ("Offline sync"), descriptions say what it does in one sentence.

## Cards

- **Use** for parallel, linkable items with their own pages: posts, projects, case studies, products. Add images when items have them.
- Three, four, six, or eight cards fill the grid; one or two leave empty columns at desktop width, so use MediaText or a list instead.
- Cards are not a layout tool for prose or features. Never put cards inside cards.

## Testimonials

- Real quotes only, with name and role or company. One strong, specific quote beats three vague ones.
- `layout="list"` for one or two longer quotes; `cards` for three short ones of similar length.
- Place proof after the visitor understands the offer (after features), not before.

## Stats

- **Only facts the brief supplies**, each with a label that says what was counted and a context that says compared to what or when.
- Two to four items. A row of big numbers under the hero is a cliché; put Stats where the numbers prove a claim the previous section made, or write the number into that section's sentence instead.

## LogoCloud

- Only real customers or partners you have permission to show, as same-weight monochrome SVGs.
- Leave `title` out or make it a plain sentence ("Used by teams at"). Five or six logos fit one row; a single logo wrapping onto a second row looks accidental.

## Pricing

- Two or three tiers. Highlight at most one, and only if it is the one most visitors should pick.
- Feature lists are parallel across tiers (same order, same wording). List what each tier includes; a long list of excluded features is noise.
- The call to action names the plan's action ("Start free trial", "Contact sales"), not "Choose".
- Detailed comparisons go in a native table after the tiers.

## Cta

- One closing call to action per page, using the same action wording as the hero.
- Start-aligned by default; `align="center"` only for a single-statement close.
- `variant="brand"` makes it the page's bold closing band; skip it when the hero is already brand-toned and close by.

## Newsletter

- Only when there is regular content to send. Say what arrives and how often in `text`; keep `disclaimer` factual.
- It defaults to the brand tone; do not place it next to another brand-tone section, or set `variant="raised"`.

## Text

- Running prose in prose width. Use real headings (h2, h3) inside long Markdown, never bold paragraphs as headings.
- Do not use Text for a single centred sentence between sections; that is either a heading of the next section or not needed.

## Accordion

- For questions people actually ask (billing, delivery, access). Each title is the question in the visitor's words; the answer starts with the answer.
- Five to ten items. Do not hide primary information (price, address, opening hours) inside an accordion.

## Gallery

- Photographs of the real place, product, or work. Grid for six or more similar images; `filmstrip` for a sequence.
- Captions state facts (what, where), never sell.

## MapEmbed

- Always pair with the written address and a directions link; the map is a supplement, not the only source.
- Give it a fixed `height` so it does not dominate the page.

## Countdown

- Event pages only, with the date and time also written as text. It is not urgency decoration for sales.
