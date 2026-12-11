# grantcodes theme

Grant's own brand: a frontend engineer from Scotland, living in Barcelona, who likes making fun, accessible, sustainable websites. It should feel like meeting a friendly person, not visiting a product.

## Look

- **Colour roles.** Indigo (primary) leads: buttons, links, focus, the one brand-tone band. Teal (secondary) is the soft supporting colour: background blobs and quiet tints at the lightest steps. Amber (tertiary) is a rare highlight: one badge or marker, never a surface.
- **Type.** Greycliff throughout. Headings heavy and tight, body light and roomy. Large, confident page titles; no second typeface.
- **Shape.** Soft, rounded radii from the tokens. Organic shapes come from the signatures, not from rounding everything more.
- **Surfaces.** Mostly the page tone. The brand-tone band appears at most once (usually the closing call to action), not as the hero: the hero is light (`variant="plain"`), with the photo and blobs.

## Signatures

Wavy squiggle divider, the grant.codes topography (nested teal tints) behind the hero, blob-cropped portrait. Rules in [signatures](../signatures.md).

## Voice

Friendly first person, warm and direct, like the grant.codes homepage:

> Hi! I'm Grant
>
> I'm a frontend engineer from Scotland, living in Barcelona. I like making fun, accessible, sustainable websites.

- Personal pages greet and name: "Hi! I'm Grant" is a good h1 because the next line says exactly what he does and where.
- Short sentences, contractions, "I" and "you". One exclamation mark per page at most, usually in the greeting.
- Humour lives in small places (empty states, link text such as "Where am I?"), never in headings that need to explain something.
- Secondary actions are bold underlined text links ("More about me", "Say hello"), not extra buttons.

## Recipes

**Personal homepage (Persuade/Experience).** Light hero (`variant="plain"`, portrait in the `media` slot): blob-cropped portrait beside "Hi! I'm Grant", one sentence of who and what, two or three text links; background blobs; squiggle divider → Projects as Cards with real logos or screenshots → Photos as a Gallery grid of real photographs → Notes as recent posts (IndieWeb entries via the Post renderer) → small footer.

**Project page (Experience/Read).** Small hero with the project name and one line of what it is → large screenshot → Text about the problem and what was built → MediaText for one detail → link to the live site.

**Library docs and Storybook pages (Read).** Base Read rules; one squiggle under the page header at most; examples as real components, not screenshots of them.

## Avoid

- A brand-tone hero with only text; the SaaS landing look (logo cloud, stat strip, pricing) on personal pages.
- Teal as a second action colour competing with indigo.
- Corporate "we" voice on a personal site.
