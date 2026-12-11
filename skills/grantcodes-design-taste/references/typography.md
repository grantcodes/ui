# Typography

The theme sets the typefaces and scale. Taste is in choosing roles, keeping them consistent, and giving text room.

## Roles

| Role | Token | Use |
| --- | --- | --- |
| Page title | `--g-typography-h1-font` | one per page |
| Section heading | `--g-typography-h2-font` | each section's heading |
| Group / item heading | `--g-typography-h3-font`–`--g-typography-h5-font` | cards, feature items, form groups |
| Lead / standfirst | `--g-typography-body-lg-font` | one short paragraph under a page or section heading |
| Body | `--g-typography-body-font` | running text, descriptions |
| Meta / help | `--g-typography-body-sm-font` with `--g-color-content-subtle` | dates, captions, help text |
| Code / data | `--g-typography-font-family-mono` | code, measurements, IDs; never as a "technical" costume |

Use `font: var(--g-typography-…-font)` shorthands so size, weight, line height, and family stay together.

## Rules

- **Heading levels follow the outline, not the look.** One h1 (Hero renders it). Block section titles render h2 and item titles h3; custom sections follow the same levels. Never skip a level.
- **Steps must be visible.** Adjacent roles differ clearly in size or weight. If a footer column heading is louder than a section heading, the hierarchy is wrong.
- **Measure:** body text 45–75 characters per line (`grantcodes-container align="prose"` is 65ch). Leads and centred text are narrower, around 55ch.
- **Wrapping:** base styles already set `text-wrap: balance` on headings and `pretty` on paragraphs. Do not hand-break headings with `<br>`; if a heading wraps badly, edit the copy.
- **Emphasis** comes from weight or size, not colour on a single word, italics on a whole quote, or gradient text.
- **Case:** sentence case for headings, buttons, and labels. No all-caps labels; if a label must be small, use the meta role.
- **Secondary text on coloured surfaces** uses that surface's content token (for example `--g-color-content-primary-knockout`), never a grey that loses contrast.
- **Numbers** in tables and columns of figures use `font-variant-numeric: tabular-nums`. Display numbers (stats, prices) keep proportional figures: Greycliff's tabular digits space out badly at large sizes.
- **Length** of headings: two to eight words. A five-line hero heading at desktop width means the heading is too long or the container too narrow.
