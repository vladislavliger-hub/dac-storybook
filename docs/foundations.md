# Foundations

Tokens live in `src/tokens/*.css` as CSS custom properties. Components use tokens only, never raw values.

## Grid and breakpoints

| | Mobile | Tablet | Desktop |
|---|---|---|---|
| Range | 360 to 767 px | 768 to 1279 px | 1280 px and wider |
| Design frame | 390 | 768 | 1440 |
| Columns | 4 | 8 | 12 |
| Gutter | 16 px | 24 px | 24 px |
| Page margin | 16 px | 32 px | `clamp(32px, 6.667vw, 96px)`, 96 px at 1440 |
| Content width | fluid | fluid | max 1248 px, centred |
| Section padding (top, bottom) | 48 px | 64 px | 96 px |
| Heading to content | 32 px | 40 px | 48 px |

At 1440 one column is 82 px and column *n* starts at `96 + (n - 1) × 106` px. Wider screens keep the content centred at 1248 px; section backgrounds run to the edge.

Rules:

1. **Everything snaps to columns.** Text blocks, images, cards and dividers start and end on column lines. Use the grid utilities (`.dac-container`, `.dac-grid`) or `grid-column` with the shared variables.
2. **Leave a column of air** between a text column and an image: text in columns 1 to 5, image from column 7. Column 6 stays empty.
3. **Images may bleed** to the right edge of the screen from a column line (hero, media blocks). They never start between columns.
4. **Line length**: body text max about 75 characters (columns 1 to 5 or 1 to 6 on desktop).
5. Neighbouring sections share the same column divisions, so edges line up down the page.

Turn on the grid overlay in Storybook with the **Grid** toolbar button.

## Color

| Token | Value | Use |
|---|---|---|
| `--color-ink` | #2D2D2D | text on light, dark panels |
| `--color-ink-soft` | #4A4A4A | secondary text on light, lines on dark |
| `--color-muted` | #7A7A7A | captions on light |
| `--color-faint` | #ABABAB | secondary text on dark |
| `--color-line` | #E4E4E4 | hairlines on light |
| `--color-surface` | #FFFFFF | page |
| `--color-surface-2` | #F6F6F7 | sunken sections |
| `--color-surface-3` | #EDEDEF | disabled fills |
| `--color-cool-blue` | #1982FF | focus ring |
| `--color-coral` | #FF3F44 | button glow |
| `--gradient-brand` | 120deg, #FF5308 to #FF27B8 | the brand accent |

The seven brand hues and their 80/60/40 tints are in `colors.css`. Do not invent new tints.

Color modes for blocks: **light** (white or #F6F6F7 ground, ink text) and **dark** (ink ground, white text, faint secondary text).

## Gradient

Use the gradient as an accent only:

- **Heading highlight**: one key phrase of 1 to 3 words in an H1 or H2 (28 px and larger). One highlighted heading per screen. Example: "Custom **AI Eye Tracking** Software Development".
- **Strips**: a 6 to 8 px bar at the top edge of the hero and dark panels.
- **Markers**: the short bar before an eyebrow label.
- **Buttons**: the 1 px button outline and the arrow.
- **Icons**: stroke of stat and feature icons.

Never:

- gradient behind body text or small text (white on gradient is 3.23:1, large text only);
- gradient on eyebrows, captions, button labels or text under 24 px;
- gradient text inside a gradient area;
- more than one highlighted phrase in a heading;
- the gradient as a full section background.

## Typography

One family: **Nunito Sans** (self-hosted with `@fontsource/nunito-sans`, no Google Fonts CDN for GDPR).

| Style | Desktop | Tablet | Mobile | Weight | Line height | Figma text style |
|---|---|---|---|---|---|---|
| H1 | 48 | 40 | 36 | 600 | 1.15 | Brand/H1 (mobile frames: Brand/H2) |
| H2 | 36 | 32 | 28 | 600 | 1.15 | Brand/H2 (mobile frames: Brand/H3) |
| H3 | 28 | 26 | 24 | 600 | 1.15 | Brand/H3 |
| H4 | 22 | 22 | 22 | 600 | 1.15 | Brand/H4 |
| H5 | 18 | 18 | 18 | 700 | 1.15 | Brand/H5 |
| P big | 22 | 20 | 18 | 400 | 1.4 | Brand/P Big |
| P | 17 | 17 | 17 | 400 | 1.55 | Brand/P Base |
| Caption | 13 | 13 | 13 | 400 | 1.45 | Brand/Caption |
| Label (eyebrow) | 13 | 13 | 13 | 700, uppercase, +0.08em | 1.45 | Brand/Label |
| Button | 14 | 14 | 14 | 700 | 1 | Web/Button |

Rules:

- Text larger than 20 px is semibold (600), never bold. Headings use -1% tracking.
- No period at the end of a heading. Question and exclamation marks are fine.
- **No single word on the last line.** Put a non-breaking space (`&nbsp;`) before the last word of a heading, card title or button label. Skip it only when the two words together are wider than the line on mobile; a split word is worse than a lone one.
- **No short word at the end of a line.** Articles, conjunctions, prepositions and possessives (a, an, the, and, or, of, in, on, at, to, for, with, by, from, into, our, your, &) are glued to the next word with `&nbsp;`, so "in Computer Vision" breaks before "in", not after it.
- **No hyphenation in headings.** Headings never split a word, neither automatically nor with a manual hyphen. If a word does not fit, shorten or rewrite the heading.
- `nbsp()` in `src/utils/html.js` applies the first two rules; components call it on headings and card titles. The hero H1 glues short words only and uses `text-wrap: balance`, because a forced pair can be wider than a 390 px screen. All headings also get `text-wrap: pretty` and `hyphens: none`. In Figma use the same non-breaking spaces (Option/Alt + Space).
- Sentence or title case for headings as in the source content; uppercase only for eyebrow labels. Button labels are always in sentence case: "Schedule your workshop", not "Schedule Your Workshop".
- Heading styles (H1 to H5) only for headings and card titles. Leads, statements and descriptions use P big or P, even when they run under a heading or close a block.

## Spacing, radius, elevation

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 px (`--space-1` to `--space-9`). Use only these values.
- Radius: pill for buttons, 8 px for form fields, 4 px for tags and checkboxes, **0 for cards, panels, sections and images**.
- Elevation: no shadows on flat surfaces. Shadows only on dialogs, toasts, tooltips, and the button glow.

## Logo

- **The pattern inside the mark is always white**, on every ground: light, sunken grey, dark or a photo. It is never black, grey or see-through.
- Use only the files in `public/img/brand/` through the `logo()` atom. Each file has a white disc under the pattern, so the mark looks the same everywhere.
- `dark` logo on light grounds, `light` logo on dark grounds; the mark (gradient disc with the white pattern) does not change between them, only the word mark does.
- Do not recolor, redraw, outline or add effects to the logo, and do not put the mark on the gradient.
- When you export a new logo file from Figma, check the pattern is filled white before you add it.

## Imagery

- **Cover ratio 1200 × 680** (about 1.76:1) for case study and blog covers and the hero image slot. Use `aspect-ratio: 1200 / 680` so covers go in without cropping; where a block forces another ratio, crop at most about 25% and protect the subject with `object-position`.
- No color overlays or tints on photos (the blue hero tint was dropped).
- Hero on mobile and tablet: text first, then the image full width at 1200 × 680 with a hard edge, no fade into the dark panel. A page may swap in a colored cover for this stacked layout with the hero's `imageMobile` (art direction).
- Photos in groups (capabilities) may be small; device photos stay in color because they show heatmaps.
- Every image needs an `alt` text. Decorative images use `alt=""`.
- AI generated or modified images get the AI label (work in progress).

## Logo walls (client and tool logos)

- Every logo sits in an **equal fixed box**: no outline, no fill, in color. The boxes line up on the grid; the logo is centred in its box.
- Logos are sized **optically**, not to the same width or height: a wide word mark gets more width and less height, a round or square mark less of both, so they all carry the same visual weight.
- The optical size is set in Figma and stored in the data as `size: [width, height]` in Figma pixels inside the box (Tech stack: 122 × 72, Trusted by: 152 × 72). Files with padding are drawn larger; the box clips them.
- Used in **Tech stack** (3 logos per category) and **Trusted by** (5 per row on desktop and tablet, 3 on mobile).
- A new logo: place it in the Figma box, set its optical size there, copy the size into the data.

## Icons

- Library: **Lucide** (lucide.dev, ISC license, free for commercial use; keep the license notice in the repository).
- Stroke: **2 px at every size** (`absolute-stroke-width`), round caps and joins, no fills.
- Sizes: 16 (inline, buttons), 20, 24 (default), 32 (feature and stat icons).
- Color: `currentColor`; accent icons may use the brand gradient on the stroke.
- Figma variant names are the Lucide names, so `Icon / Line · cloud-cog` in Figma is `icon("cloud-cog")` in code.
- One library only. Old detailed icons stay as small illustrations; no new ones are drawn in that style.
- Browse and copy icon names in Storybook: **Foundations / Icons**.

Where each style goes (the same in Figma, library **Icon / Line**, and in code):

| Block | Size | Color | Icons |
|---|---|---|---|
| Tech stack, category icon | 32 | brand gradient | brain-circuit, cog, cloud-cog, chart-area, scan-search, database, monitor-smartphone |
| Applications tiles | 32 | brand gradient | heart-pulse, graduation-cap, shopping-cart, shield-check |
| Stats | 32 | brand gradient | eye, target |
| Benefits tiles | 32 | Cool Blue | smartphone, move-3d, layout-grid, chart-column, lock-keyhole |
| Process steps | 24 | Cool Blue | target, flask-conical, database, sliders-horizontal, rocket |
