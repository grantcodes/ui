# Tells

Patterns that make a page read as generated or templated. Each one is fine when the content asks for it; it is a tell when it appears because it is the default. When you spot one, replace it with the alternative instead of toning it down. The brief's explicit wishes always win.

## Page structure

| Tell | Instead |
| --- | --- |
| Every section is a centred heading, centred lead, and grid | Start-aligned sections; vary tone, alignment, and density between neighbours |
| Identical icon + heading + text tiles as the main content | MediaText showing the real thing; FeatureList without icons for the secondary list |
| Big number, small label strip under the hero | Put the number in the sentence it proves; Stats only with real, sourced figures |
| "Trusted by" logo row of placeholder or unpermitted logos | Leave it out until real logos exist |
| Three testimonials with stock avatars and generic praise | One real, specific quote with name and role |
| A tall text-only hero filling the screen with brand colour | `size="sm"`/`md`, or slot real media |
| Grey placeholder images left in | Real images, or a different block that needs none |
| Section numbers (01 / 02 / 03) on content that is not a sequence | Plain headings; numbers only for real steps |
| A closing call to action and a newsletter and another banner | One closing action |
| Modal for a task that needs no interruption | Inline form or a separate page |

## Surface

| Tell | Instead |
| --- | --- |
| All-caps tracked eyebrow above every heading | Delete it; let the heading speak (the library has no eyebrow option) |
| One word in a heading coloured, italic, or gradient | Emphasis by size or weight of the whole line |
| Gradient text, decorative glass/blur, glowing halos | Flat semantic surfaces |
| Cards inside cards; every element in a rounded box | Group by spacing first; one level of container |
| Coloured bar down one side of a box | A full border, a tint, or a leading icon or label |
| Shadow and border on the same element | One elevation: border or shadow |
| Hard offset shadows (`4px 4px 0`) | Theme shadows (`--g-box-shadow-sm`/`md`/`lg`) or none |
| Emoji or Unicode glyphs as icons | Lucide icons through the library's icon support |
| Monospace for decoration | Mono only for code, data, and measurements |
| Raw hex colours or `--g-ref-*` in page CSS | Semantic `--g-color-*` tokens |
| Grey secondary text on a coloured band | The band's own content token |
| A ghost or icon button that starts or ends a row sits indented from the text beside it | `flush="start"`/`"end"` on the Button, MenuToggle or SidebarToggle, not a negative margin |

## Motion

| Tell | Instead |
| --- | --- |
| Every section fades or slides in on scroll | Nothing moves because the page scrolled |
| Hover lift and shadow on every card, linked or not | Hover feedback only on things that are links or controls |
| Pulsing dots, looping decorations | One authored moment at most; state changes animate |

## Copy

| Tell | Instead |
| --- | --- |
| Mood headline ("Ship faster without the chaos") | Category and audience ("Project tracking for small dev teams") |
| "Learn more", "Get started" everywhere | Verb plus object, same wording for the same action |
| Filler adjectives (seamless, powerful, robust) | The fact the adjective stands in for |
| Invented specifics ("38% fewer re-runs") | Only figures from the brief |
| "Whether you're A or B", "It's not just X, it's Y" | Say what it is |
| Two-fragment headings on every section ("Fast. Simple.") | One plain heading; at most one per page |
| Corporate "we" and "solutions" on a personal site | First person, plain words, the theme's voice |

## Calibration

Generated pages also cluster on a few looks: warm cream with a serif and terracotta accent; near-black with one acid accent; hairline broadsheet columns with zero radius; purple-to-blue gradients. Grantcodes themes already set the palette, so this mostly matters for custom sections: stay inside the theme's tokens rather than adding one of these looks on top.

Two are close to home. grantcodes leads with indigo, so a full-bleed indigo gradient hero reads as the generic purple SaaS look; lead with the light hero, portrait, and blobs instead. grantina pairs a serif with a pale secondary, so keep it off cream-and-terracotta and let indigo and type carry it.

Signatures are the antidote to these looks, but only in their slots and numbers ([signatures](signatures.md)). Squiggles on every heading or blobs behind every section become a costume of their own.
