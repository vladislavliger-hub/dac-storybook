# Using the components

## Building a page

1. Start with **Breadcrumb** and one **Hero**.
2. Add sections from Organisms. Any order works, but alternate grounds: light (white), sunken (#F6F6F7) and dark (ink). Never put two dark sections next to each other.
3. End with **Contact** and **Footer**. The **Workshop CTA** or **Expert** block goes in the second half of the page.
4. Do not change spacing, colors or fonts inside a block. If a block does not fit the content, ask for a new variant instead of overriding CSS.
5. One H1 per page (in the hero). Section titles are H2, card titles H3 or H4.

## Content limits

| Element | Limit |
|---|---|
| Hero H1 | 2 lines on desktop, about 45 characters |
| Hero description | about 160 characters |
| Eyebrow | about 32 characters, uppercase |
| Section H2 | 2 lines |
| Button label | about 25 characters, starts with a verb, sentence case ("Schedule your workshop", "Contact us"); capitals only for names (IT, TensorFlow, PoC) |
| Card title | 2 lines |
| Card text | about 220 characters |
| Stat number | up to 6 characters (80%, <1 cm) |
| Stat label | about 50 characters |
| Case study tags | max 2 |
| Body line length | about 75 characters |

Headings:

- no period at the end;
- no single word on the last line, no short word (a, the, and, of, in, for, your…) at the end of a line, no hyphenated or split words (see Foundations, Typography; `nbsp()` handles the first two);
- gradient highlight on one key phrase only, where the block allows it;
- heading styles are for headings only. A lead, statement or description that runs to three lines or more is set in P big (or P), even when it should stand out.

Before you hand over a page, read every heading at 1440, 768 and 390 px wide and check these line breaks.

## Responsive behaviour

Breakpoints: mobile below 768 px, tablet 768 to 1279 px, desktop 1280 px and wider.

| Pattern | Desktop | Tablet | Mobile |
|---|---|---|---|
| Text + image (hero, media blocks) | text columns 1 to 5, image from column 7, may bleed to the edge | stacked: text, then image full width | stacked: text, then image full width |
| Card grids | 3 or 4 per row | 2 per row | 1 per row |
| Logo grids | 6 to 8 per row | 4 per row | 3 per row |
| Stats row | in a row, aligned to columns | in a row | stacked |
| Section heading | left column, content right | above the content | above the content |
| Tables (tech stack) | 3 columns per row | 2 columns | 1 column, rows stacked |
| Footer | 4 link columns | 2 columns | accordion |

Images keep their ratio (`aspect-ratio`) and never get stretched. Touch targets are at least 44 × 44 px.

## Accessibility

- Contrast AA: body text 4.5:1, large text 3:1. Never small text on the gradient.
- Every interactive element has a visible focus state (`:focus-visible`, Cool Blue ring).
- Keyboard: everything reachable with Tab, in reading order. Accordions use `<button aria-expanded>`.
- Images have `alt`; decorative images `alt=""`.
- Respect `prefers-reduced-motion`.

## Status of components

Components marked **WIP** in Storybook are placeholders: the design is not final yet (header and mega menu, mobile menu, AI image label, page types other than the service page). Do not build them from the placeholder.
