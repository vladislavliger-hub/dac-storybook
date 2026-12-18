# Service page blocks

The blocks added after the Eye Tracking page, from the redesign of four more service pages: **IT Audit**, **TensorFlow**, **PoC Computer Vision** and **Build-Operate-Transfer (BOT)**. Each page is in Storybook under **Pages/** and is built only from library components, with the original texts of the live site. Every block has Desktop, Tablet and Mobile stories and a docs page with its props.

The general rules still apply: 12-column grid, section padding 96 / 64 / 48, heading-to-content 48 / 40 / 32, grounds alternate (never two dark sections in a row), gradient text only on one phrase of an H1 or H2, Lucide icons at 2 px. See [Usage rules](usage-rules.md) and [Foundations](foundations.md).

## Copy

The texts are the live texts, word for word. What changed is presentation only:

- Labels a layout needs: "Step 1" to "Step 6", the name and role joined with " · ", the matrix chips ("DAC · Build–Operate"), the timeline lane labels from Figma ("Roles to hire", "On DAC payroll"…).
- Typos fixed and marked in Figma: "Strategic Report" and "components" (IT Audit), "TensorFlow" in a TF FAQ answer, "build" in a PoC FAQ answer.
- Form labels follow the HubSpot forms of the live pages.

Do not shorten or rewrite a text to fit a block. If a text breaks a content rule (a button label over 25 characters, a heading with a period), keep the original and raise it with marketing.

## New blocks

| Block | Storybook | Call | Used on | Behaviour |
|---|---|---|---|---|
| CTA bar | Organisms/CTA bar | `ctaBar({ text, buttonLabel, mode })` | IT Audit, PoC, BOT | One line of P big text and a secondary button in a slim panel, 48 px above and below. `mode`: light (grey panel on white, Figma), sunken (white panel on grey), dark. Text above the button on mobile. |
| Feature tiles | Organisms/Feature tiles | `featureTiles({ title, lead, tilesTitle, items })` | IT Audit | Heading and lead in columns 1–4, icon tiles in columns 5–12. "Hidden risks" and "What you get". |
| Expert CTA | Organisms/Expert CTA | `expertCta({ name, role, title, text, buttonLabel })` | IT Audit, TensorFlow | Portrait card with the DAC ornament clipped in the corner. `text` is optional (TensorFlow). |
| Trusted by · split | Organisms/Trusted by split | `trustedBySplit({ title, text, logos })` | IT Audit | Heading and text in columns 1–4, logo boxes 5 per row in columns 5–12. Logos in colour, one box size, optical sizes from Figma. |
| Contact · intro | Organisms/Contact intro | `contactIntro({ title, lead, statements, ground })` | IT Audit, TensorFlow, PoC | The contact form with a page-specific invitation. `ground: "sunken"` (white panel, IT Audit) or `"default"` (fields on the white page, TensorFlow and PoC, so it never sits on grey next to the grey FAQ). |
| Intro with photo | Organisms/Intro with photo | `introMedia({ title, text, photo })` | TensorFlow | Text in columns 1–5, photo in columns 7–12, never cropped. Photo below the text on tablet and mobile. |
| Case study cards | Organisms/Case study cards | `caseStudyCards({ title, items })` | PoC | Three cards of 4 columns (2 per row on tablet, 1 on mobile): photo, service tags, title; the whole card is the link. |
| FAQ | Organisms/FAQ | `faq({ title, highlight, items, open })` + `initFaq(root)` | TensorFlow, PoC, BOT | Accordion: one answer open at a time, the first one open on load. The question is a button in an H3 with `aria-expanded`. 320 ms height animation, instant with reduced motion. Without JavaScript all answers are visible. |
| BOT timeline | Organisms/BOT timeline | `botTimeline()` + `initBotTimeline(root)` | BOT | Scope, Build, Operate, Transfer, Own. The section pins while you scroll and the steps advance one by one; the payroll lanes on the left show who employs the team at each step. Replay restarts it (about 0.9 s per step). Reduced motion or no JavaScript: all steps shown, final state. Mobile: the lanes sit above the steps. |
| Team stories | Organisms/Team stories | `teamStories()` | BOT | Two client stories: logo, H3, text, then the number and the link in a footer under a hairline. |
| Quote | Organisms/Quote | `quote({ text, name, role, portrait, joined })` | BOT | Dark card inside the grey section, portrait to the card edge. `joined: true` removes the top padding so it continues the section above (Team stories). |
| Compare table | Organisms/Compare table | `compareTable({ columns, rows, highlightColumn })` | BOT | Table with the BOT column highlighted (gradient line on top). Below 1280 px each row becomes a card: the BOT answer first, the others as label and value. |
| Tile grid | Organisms/Tile grid | `tileGrid({ ...TILE_GRID_PRESETS.commitments })` | BOT | 2, 3 or 4 tiles per row with an icon or eyebrow, a title and text or lists. Presets: `startOptions`, `commitments`, `legalFrame` (split layout). |
| Vetting | Organisms/Vetting | `vetting()` | BOT | Six step cards (the last one dark: your decision), then the timing line and a note. |
| Responsibility matrix | Organisms/Responsibility matrix | `responsibilityMatrix()` | BOT | Who does what at each step: gradient bars for DAC, outlined bars for the client, a square for a client decision. Below 1280 px each row becomes a list of chips ("DAC · Build–Operate"). Screen readers hear the step names. |
| Pricing | Organisms/Pricing | `pricing()` | BOT | Text and a link on the left, an info card on the right. |
| Cities | Organisms/Cities | `cities()` | BOT | Photo with a caption, text, two fact cards (big number, label, gradient hairline, title, text or dated facts) and a "web search vs DAC" table. |
| Shortlist form | Organisms/Shortlist form | `shortlistForm()` | BOT | The look of the BOT HubSpot form, see below. |

Extended blocks: **Hero** (`secondaryCta` with `arrow: false`, `phases` overlay for BOT, plain stats), **Process** (`layout: "wide"` with step illustrations and lists, IT Audit), **Team** (`layout: "rows"`, IT Audit), **Applications** (services with lists, industries, use cases, why DAC, with photo, with tags), **Case study** (list of cases), **Workshop CTA** (`kicker`), **Certificates** (`showTitle`), **Expert** (`photoColumns`, `ornament`, `personBreak`), **Button** (`arrow: false` per button; link labels wrap on narrow screens).

## Forms and HubSpot

The live pages use HubSpot forms (portal 6254784). Production keeps them: the developer embeds the HubSpot form and styles it with the CSS of **Contact** and **Shortlist form**. Our forms are the visual spec, not a replacement:

- Field names, order, options and required marks are the ones of the HubSpot form (the mapping table is on the Shortlist form docs page).
- "Roles you need to hire" stays a HubSpot multiple-checkbox field. It is only styled as chips that wrap in rows, so nine options take two or three rows on mobile instead of nine lines of checkboxes. Selected chip: dark fill, white text.
- Start timeline and Planned team size are selects ("Please Select" as in HubSpot).
- If the team builds the forms in Astro instead, they must post to the same HubSpot form so the CRM keeps working.

## Open points

- The DAC bars of the responsibility matrix carry a small white label on the gradient (about 3.3:1), as in Figma; Foundations says no small text on the gradient. Needs a design decision.
- Some original button labels are longer than 25 characters ("Or ask for a free city shortlist", "Get the fee formula for your team: book a call", "Work with us on TensorFlow Development"), and the BOT H1 has two sentences with a period. Kept as on the live site.
- The live copy has errors for marketing to fix: "PyTorch" on the TensorFlow page (Hire TensorFlow Developers, Why Develop PyTorch Models), "gaze estimation system" in the TensorFlow expert CTA.
- HubSpot's full country list for the phone field is not copied (a sample of countries in the spec).
