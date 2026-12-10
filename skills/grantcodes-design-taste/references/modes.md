# Modes

The mode names what success looks like for the visitor on this surface. Choose it from the surface, not the product: a developer tool's landing page is Persuade; its settings screen is Operate; its changelog is Read. Write the mode on the first line of the page plan.

| Mode | Visitor succeeds when | Typical surfaces | Loudness |
| --- | --- | --- | --- |
| Persuade | they understand the offer and take the action | landing, pricing, services, about, event | one bold move, generous space |
| Operate | they finish a task quickly and correctly | dashboards, settings, forms, chat, admin | quiet, dense, predictable |
| Read | they understand and keep reading | blog posts, docs, guides, changelogs | calm, one column, type-led |
| Experience | they look at the work | portfolio, gallery, case study | the work leads, interface recedes |

## Persuade

- The first screen says what is offered, for whom, and shows one primary action. Show something only this product or place has (a screenshot, a photograph, a real number from the brief).
- Build from blocks: Hero, MediaText, FeatureList, Testimonials, Pricing, Cta. Five to eight sections is usually enough; a page that needs twelve is two pages.
- Generous spacing between sections, tight spacing inside groups.
- Spend the one bold move here: a media hero, a full-width photograph, a brand-tone band, or a large type statement.
- One closing call to action that repeats the hero's action in the same words.

## Operate

- No hero, no marketing blocks. The page title is a plain h1 that names the screen ("Notification settings").
- Use AppBar or Sidebar for navigation, List for rows, FormField around native controls, Card only to group a set of related controls, Notice and Toast for feedback, Dialog only for tasks that need interruption.
- Density is higher: smaller gaps (`--g-spacing-sm` to `--g-spacing-md` between related controls), consistent row heights, tabular numbers for data.
- Familiar patterns beat novelty. Primary action at the end of the form, destructive actions separated and confirmed.
- Design the empty, loading, error, and success states; they are most of what people see.

## Read

- One column at prose width (`grantcodes-container align="prose"` or the Text block). Measure 45–75 characters.
- Type carries the page: clear h1, a short standfirst, h2/h3 for real sections, generous paragraph spacing. Images sit in or slightly wider than the text column, never overlapping meta or text.
- Breadcrumb and Pagination for wayfinding; at most one call to action at the end (a newsletter or related posts).
- No marketing blocks mid-article.

## Experience

- The work fills the first viewport: Gallery, full-width images, MediaText with large media.
- Text is short captions of fact (client, year, role), not sales copy.
- Interface chrome is minimal and quiet; navigation stays findable.
