---
name: grantcodes-design-taste
description: Grant Richmond's design taste for anything built with @grantcodes/ui, @grantcodes/astro blocks, or Grantcodes tokens — the shared base (friendly, fun, accessible, sustainable), per-theme personality for grantcodes, grantina, todomap, and wireframe, signature motifs, section choice and rhythm, and first-person copy. Use when building, redesigning, polishing, or reviewing a page or screen with these packages, choosing how a theme should look and sound, or when a Grantcodes page looks generic or templated. Not for import paths, props, and setup (use grantcodes-design-system) or for design work that does not use these packages.
---

# Grantcodes design taste

Every Grantcodes project shares one designer's taste: Grant's. The base is the same everywhere; each theme expresses it with its own colour, type, voice, and signature shapes. The tokens already fix palette, typefaces, and component behaviour. This skill decides the rest: which sections, in what order, how loud, which signatures, and what the words say. For imports, props, and setup, load `grantcodes-design-system`; this skill never restates its API.

## The base personality

- **Friendly.** A person is talking: first person, warm, direct. Personal sites open with a hello and a face.
- **Fun.** One playful signature per page (a squiggle, a blob crop, the topography), never a theme park. Fun is in the details and the words, not in effects.
- **Accessible.** Contrast, focus, keyboard, reduced motion, and plain language are not negotiable, and decoration never carries meaning.
- **Sustainable.** Static by default, light pages, compressed images, no autoplay video, no WebGL or scroll effects, JavaScript only where interaction needs it.
- **Real.** Real photos, real projects, real facts. A grey placeholder or invented number is worse than nothing.

## Workflow

1. **Identify the theme** and read its layer: [grantcodes](references/themes/grantcodes.md), [grantina](references/themes/grantina.md), [todomap](references/themes/todomap.md), or [wireframe](references/themes/wireframe.md). The theme layer overrides base defaults where they differ; it never overrides the accessibility floor.
2. **Name the surface and its mode:** Persuade, Operate, Read, or Experience ([modes](references/modes.md)). The mode sets density and how loud the page may be.
3. **Collect real material and write the copy first** in the theme's voice ([copy](references/copy.md)). Never invent figures, testimonials, customers, or logos; leave the section out instead.
4. **Plan the page as a list of sections** with a recipe from [page composition](references/page-composition.md): each section's idea, block, variant, and density, the one bold move, and where the theme's [signatures](references/signatures.md) go.
5. **Review the plan against [tells](references/tells.md)** and cut anything that is there only because templates have it.
6. **Build** with blocks and components ([blocks](references/blocks.md), [typography](references/typography.md)), semantic `--g-*` tokens only.
7. **Verify by looking** at 1440, 768, and 390 px, plus keyboard and reduced motion ([verify](references/verify.md)).

## Principles

- **Content decides structure.** A section exists because the visitor needs it there. Parallel items get a grid; a sequence gets numbers; a single idea gets a single block.
- **One bold move per page,** and on Persuade and Experience pages it is usually the theme's signature (the hero topography, the squiggle under a statement). Everything else stays quiet.
- **Rhythm, not repetition.** Vary surface tone, alignment, and density between neighbouring sections.
- **Equal edges.** Every section's content starts on the same left edge unless a break is deliberate.
- **Left-aligned by default.** Centre only a short single statement.
- **One action, one wording.** The main action reads the same everywhere; at most two actions in a hero. Secondary actions are text links, not more buttons.
- **Motion answers people.** Hover, press, open, and confirm states move using `--g-animation-*` tokens; nothing moves because the page scrolled.
- **Quality floor, silently.** Contrast at least 4.5:1, visible focus, 16 px body minimum, 45–75 character measure, touch targets at least `--g-size-touch-target`, no horizontal scroll at 320 px.

## Never

- Invented numbers, quotes, customers, or logos; placeholders or lorem ipsum in a shipped page.
- All-caps eyebrow labels, a stat strip under the hero, icon-tile grids as the page structure.
- Signatures on Operate screens, more than two signature dividers per page, or a signature that carries meaning.
- Gradient text, decorative glass/blur, cards in cards, a coloured bar down one side of a box.
- Raw colours, `--g-ref-*`, or one-off spacing values in page CSS.

## References

| Need | Reference |
| --- | --- |
| Theme personality, colour roles, voice, signatures | [themes](references/themes/grantcodes.md) (one file per theme) |
| Signature slots, components and rules | [signatures](references/signatures.md) |
| Mode, density, loudness | [modes](references/modes.md) |
| Section order, rhythm, recipes | [page composition](references/page-composition.md) |
| When to use and skip each block | [blocks](references/blocks.md) |
| Type roles, measure, heading levels | [typography](references/typography.md) |
| Voice, headlines, buttons, interface copy | [copy](references/copy.md) |
| Generic patterns and what to do instead | [tells](references/tells.md) |
| Screenshots, squint test, keyboard, detector | [verify](references/verify.md) |

## Sources

The base craft rules are distilled from, and credited to: Impeccable by Paul Bakaus (https://impeccable.style) for modes, the craft floor, and bans; Anthropic's frontend-design skill (https://github.com/anthropics/skills) for the one-bold-move rule, structure as information, and copy; Taste Skill by Leonxlnx (https://github.com/Leonxlnx/taste-skill) for equal edges, section rhythm, and copy rules. The personality, themes, and signatures come from grant.codes.
