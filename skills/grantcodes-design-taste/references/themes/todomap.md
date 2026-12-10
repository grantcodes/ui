# todomap theme

A playful app for making lists of places you want to visit. Playful on the outside (marketing pages, onboarding, empty states), calm and efficient inside the app.

## Look

- **Colour roles.** Pink-red (primary) for actions, pins, and the route signature; the cool secondary for quiet tints and map contours. The brand band is the bright pink with white text: below AA for body text by choice, so keep text on it short and in the theme's semibold weight.
- **Type.** Allo throughout at roundness 75 (set on the font face; the font keeps its roundness axis): rounded and friendly but still crisp. Semibold (600) for body text and extra-bold (800) for headings, so text holds up on the pink band. Keep headings short.
- **Shape.** Pill radii come from the theme. Use pills for buttons, badges, and chips; cards and panels keep their own radius so not everything becomes a capsule.

## Signatures

Dotted route divider ending in a pin dot, faint map contour lines behind the hero, pin-cropped photographs of places. Rules in [signatures](../signatures.md).

## Voice

First person plural is fine for the app ("we"), talking to "you". Playful verbs from travel and maps ("Drop a pin", "Plan the route"), but every control still says plainly what it does.

- Empty states carry the personality: "No places yet. Drop a pin on somewhere you'd love to go."
- Errors stay plain and helpful: "We couldn't find that place. Check the spelling or drop a pin on the map."

## Recipes

**App landing (Persuade).** Hero with a real screenshot of a list on the map, contour lines behind → MediaText for adding places → MediaText (reversed) for sharing a list → one testimonial if real → Cta "Start a list".

**App screens (Operate).** No signatures. MapEmbed with MapMarker pins, List for places, FormField for adding a place, Toast on save. Personality only in empty states and microcopy.

## Avoid

- Emoji as icons or pins; use real icons and the pin crop.
- Every element as a pill; decorative maps that are not the user's data inside the app.
