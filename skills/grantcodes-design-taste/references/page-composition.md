# Page composition

How sections combine into a page. Per-block advice is in [blocks](blocks.md).

## Plan first

Write the plan before markup, one line per section:

```text
Theme: todomap. Mode: Persuade. Main action: Start a list.
Bold move: real screenshot in the hero. Signatures: topography behind the hero, one divider.
1 hero      — what it is + for whom; screenshot in slot; variant brand; left
2 media-text — the core workflow, shown; variant page
3 feature-list — 3 secondary capabilities, no icons; variant page
4 testimonials — 1 quote with name and role (list layout); variant raised
5 pricing   — 2 tiers, one highlighted; variant page
6 cta       — same action wording as hero; left
```

Then check: does each section answer a question the visitor has at that point? Does the order follow the visitor's questions (what is it → does it do my job → can I trust it → what does it cost → how do I start)? Is anything here only because templates have it?

## Rhythm

- **Tight inside, generous between.** Related items `--g-spacing-xs`–`--g-spacing-md` apart; heading to content `--g-spacing-md`–`--g-spacing-lg`; sections `--g-spacing-2xl`–`--g-spacing-3xl`. More space above a heading than below it.
- **Vary three things between neighbouring sections:** surface tone, alignment, and density. If two neighbours share all three, change one or merge them.
- **Blocks carry their own section padding.** Place them directly in `main`; do not wrap them in extra padding or pull them together with negative margins.
- **Long pages need landmarks:** a tone change or a full-width image every two or three sections stops the page reading as one continuous list.

## Surface tones

Section blocks take these as `variant="page|raised|brand"` (Hero: `brand|plain`). Custom sections use the same semantic tokens. At most two tone changes per screen.

| Tone | Background / text | Use for |
| --- | --- | --- |
| page | `--g-color-background-subtle` / `--g-color-content-default` | most sections; the page background |
| raised | `--g-color-background-default` | a quiet band that separates proof or pricing from what surrounds it |
| strong | `--g-color-background-strong` | rare, high-contrast band in custom sections (no block variant) |
| brand | `--g-color-background-primary-knockout` / `--g-color-content-primary-knockout` | the one bold band: hero or a closing call to action |

Defaults: Hero and Newsletter are brand; every other section block is page. Never put two brand-tone sections next to each other, and use at most two per page. A Newsletter directly before a brand footer or after a brand Hero reads as one block: give one of them another tone.

## Edges and widths

- Every section's content starts on the same left edge. Custom sections use `grantcodes-container` at the default width so they line up with the blocks.
- Use `align="wide"` only for grids of cards, galleries, and logo rows; `align="prose"` for running text; `align="viewport"` for deliberate full-bleed media.
- Check edges in a screenshot: draw an imaginary line down the left of the hero text and confirm the sections below start on it, or deliberately do not.

## Alignment

- Default to start-aligned headings and text. Centre a section only when its content is one short statement with at most one action.
- Do not alternate centred and left sections at random; a run of left sections with one centred close reads as intentional.

## Recipes

Starting points, not templates. Drop any section you have no real material for. Theme files add theme-specific recipes (the grantcodes personal homepage, the grantina editorial page, the todomap app landing); prefer those when they fit.

**Product / SaaS landing (Persuade).** Hero with a product screenshot in the slot → MediaText for the main workflow (repeat once with `reverse` for a second workflow) → FeatureList for secondary capabilities → Testimonials (one to three real quotes) → Pricing or a link to it → Cta. Optional LogoCloud directly after the hero only with real, permitted customer logos.

**Services / agency (Persuade).** Hero naming the service and who it is for → Cards of real case studies with images → MediaText for how you work → Testimonials → Cta to contact. Skip Stats unless the brief gives verified figures.

**Local place, shop, or event (Persuade).** Hero with a photograph of the place → Text or MediaText with what is offered → Gallery → Accordion of practical questions → MapEmbed with a written address beside it → Cta (book, order, or directions). Event: add Countdown with the date also written as text.

**About page (Persuade / Read).** Small Hero (`size="sm"`) → Text in prose width → MediaText with a real photograph → Cards or a List of people → Cta.

**Pricing page (Persuade).** Small Hero with the plain promise → Pricing → Accordion of billing questions → Cta. Detailed comparisons go in a native table, not more cards.

**Blog post (Read).** Breadcrumb → h1, standfirst, author and date → featured image inside the prose column or one step wider → body in prose width → Pagination or related posts → one Newsletter at most.

**Docs page (Read).** Sidebar navigation → h1 and one-sentence summary → body in prose width with code via CodePreview → Pagination.

**Settings or form screen (Operate).** AppBar → h1 naming the screen → groups of FormField controls, each group a Card with a heading → primary action at the end → Toast on save, Notice for persistent problems.

**Chat (Operate).** ChatThreadList beside ChatThread with ChatComposer pinned at the bottom; no hero, no marketing copy; design the empty thread as a prompt to start.
