# Figma map

How the Figma file and this Storybook line up: the same names, the same tokens, one place per block. Give your AI assistant a Figma link from this page together with the repository, and it can match each frame to the component that builds it.

Figma file: **Blog and Case Study Covers Design** (access on request). Link to any node: `https://www.figma.com/design/tuQK7jqS8OaYNnoVXiSthI/Blog-and-Case-Study-Covers--Design?node-id=<id with - instead of :>`

## Pages in Figma

| Page | What is on it |
|---|---|
| **📚 Library** | Components and styles. The approved ones map 1:1 to this repository (table below). |
| **New proposal** | Approved designs only: Eye Tracking service page (current site vs new proposal), the hero variants, the other service pages in progress. |
| **Workspace** | Old iterations, hidden drafts, unfinished page types. Do not build from it. |

## Eye Tracking service page

The approved page: [desktop 870:10335](https://www.figma.com/design/tuQK7jqS8OaYNnoVXiSthI/Blog-and-Case-Study-Covers--Design?node-id=870-10335) and [mobile 870:10717](https://www.figma.com/design/tuQK7jqS8OaYNnoVXiSthI/Blog-and-Case-Study-Covers--Design?node-id=870-10717), inside the section [870:9689](https://www.figma.com/design/tuQK7jqS8OaYNnoVXiSthI/Blog-and-Case-Study-Covers--Design?node-id=870-9689) (left: current site, right: new proposal). In Storybook: **Pages/Eye Tracking**, built from **Templates/Service page**.

Each top-level layer of the page frames has the name of its Storybook block.

| Figma layer | Desktop | Mobile | Storybook | Code |
|---|---|---|---|---|
| Header | 918:5067 | 918:5552 | Organisms/Header (WIP) | `organisms/site-header` |
| Breadcrumb | 918:5107 | — | Molecules/Breadcrumb | `molecules/breadcrumb` |
| Hero | 1009:12951 | 1030:5561 | Organisms/Hero | `organisms/hero` |
| Intro | 918:5121 | 918:5568 | Organisms/Intro | `organisms/intro` |
| Trusted by | 918:5133 | 918:5576 | Organisms/Trusted by | `organisms/trusted-by` |
| Devices | 918:5148 | 918:5591 | Organisms/Devices | `organisms/devices` |
| Benefits | 918:5168 | 918:5610 | Organisms/Benefits | `organisms/benefits` |
| Capabilities | 918:5199 | 918:5636 | Organisms/Capabilities | `organisms/capabilities` |
| Case study | 918:5213 | 918:5648 | Organisms/Case study | `organisms/case-study` |
| Applications | 918:5225 | 918:5660 | Organisms/Applications | `organisms/applications` |
| Team | 918:5249 | 918:5679 | Organisms/Team | `organisms/team` |
| Certificates | 918:5277 | 918:5705 | Organisms/Certificates | `organisms/certificates` |
| Process | 918:5286 | 918:5715 | Organisms/Process | `organisms/process` |
| Workshop CTA | 918:5323 | 918:5744 | Organisms/Workshop CTA | `organisms/workshop-cta` |
| Awards | 918:5332 | 918:5752 | Organisms/Awards | `organisms/awards` |
| Webinar | 918:5355 | 918:5776 | Organisms/Webinar | `organisms/webinar` |
| Expert | 918:5364 | 918:5783 | Organisms/Expert | `organisms/expert` |
| Tech stack | 918:5375 | 918:5794 | Organisms/Tech stack | `organisms/tech-stack` |
| Contact | 918:5463 | 918:5881 | Organisms/Contact | `organisms/contact` |
| Footer | 918:5485 | 918:5903 | Organisms/Footer | `organisms/site-footer` |

Code paths are under `src/components/`. Tablet has no Figma frame: it follows the rules in [Usage rules](usage-rules.md) and the Tablet stories.

## Other service pages

Four more pages in the **New proposal** page, each with the current site on the left and the proposal on the right. In Storybook: **Pages/IT Audit**, **Pages/TensorFlow**, **Pages/PoC Computer Vision**, **Pages/Build-Operate-Transfer**. The blocks they add are described in [Service page blocks](service-blocks.md).

| Page | Desktop | Mobile | Storybook |
|---|---|---|---|
| End-to-End DevOps IT Audit | 980:4670 | 984:963 | Pages/IT Audit |
| TensorFlow Development Services | 990:4913 | 993:5123 | Pages/TensorFlow |
| PoC Development in Computer Vision | 995:5226 | 998:5423 | Pages/PoC Computer Vision |
| Build-Operate-Transfer (BOT) in Poland | 1102:2259 | 1102:2260 | Pages/Build-Operate-Transfer |

| Figma layer | Desktop | Mobile | Storybook | Code |
|---|---|---|---|---|
| IT · Hidden risks, What you get | 980:4743, 980:4789 | 984:1106, 984:1146 | Organisms/Feature tiles | `organisms/feature-tiles` |
| IT · Expert CTA | 980:4824 | 984:1176 | Organisms/Expert CTA | `organisms/expert-cta` |
| IT · Process | 981:1062 | 986:963 | Organisms/Process (wide) | `organisms/process` |
| IT · Team | 983:975 | 986:1043 | Organisms/Team (rows) | `organisms/team` |
| IT · Trusted by | 983:1037 | 986:1077 | Organisms/Trusted by split | `organisms/trusted-by-split` |
| IT, PoC, BOT · CTA bar | 983:1030, 995:5421, 1112:2524 | 986:1070, 998:5537, 1115:2739 | Organisms/CTA bar | `organisms/cta-bar` |
| IT, TF, PoC · Contact | 983:1053, 992:5240, 997:5476 | 986:1093, 994:5391, 998:5640 | Organisms/Contact intro | `organisms/contact-intro` |
| TF · Intro | 990:4987 | 993:5144 | Organisms/Intro with photo | `organisms/intro-media` |
| TF · CTA talk | 990:5023 | 993:5177 | Organisms/Expert CTA (with text) | `organisms/expert-cta` |
| TF · Services, Industries, Use cases, Why DAC | 990:5035, 991:5010, 992:5009, 992:5090 | 993:5191, 994:5143, 994:5181, 994:5247 | Organisms/Applications | `organisms/applications` |
| TF · Case studies | 991:4985 | 993:5237 | Organisms/Case study (list) | `organisms/case-study` |
| TF, PoC, BOT · FAQ | 992:5213, 997:5436, 1112:2531 | 994:5364, 998:5601, 1115:2746 | Organisms/FAQ | `organisms/faq` |
| PoC · Success stories | 997:5301 | 998:5544 | Organisms/Case study cards | `organisms/case-study-cards` |
| BOT · Hero with phases | 1123:4459 | 1123:4506, 1112:2825 | Organisms/Hero (with phases) | `organisms/hero` |
| BOT · Timeline (states 1125:2738) | 1125:2663 | 1125:3045 | Organisms/BOT timeline | `organisms/bot-timeline` |
| BOT · Teams built in Poland | 1107:2377 | 1112:2880 | Organisms/Team stories | `organisms/team-stories` |
| BOT · Quote | 1145:2806 | 1145:2807 | Organisms/Quote | `organisms/quote` |
| BOT · Compare models | 1108:2311 | 1112:2940 | Organisms/Compare table | `organisms/compare-table` |
| BOT · Start options, Commitments, Legal frame | 1108:2411, 1108:2695, 1111:2346 | 1114:2967, 1114:3039, 1114:3083 | Organisms/Tile grid | `organisms/tile-grid` |
| BOT · Vetting | 1125:3431 | 1125:3485 | Organisms/Vetting | `organisms/vetting` |
| BOT · Who does what | 1108:2489 | 1114:2576 | Organisms/Responsibility matrix | `organisms/responsibility-matrix` |
| BOT · Pricing | 1111:2324 | 1114:3062 | Organisms/Pricing | `organisms/pricing` |
| BOT · Certificates | 1111:2392 | 1115:2527 | Organisms/Certificates (with title) | `organisms/certificates` |
| BOT · Cities | 1111:2401 | 1115:2537 | Organisms/Cities | `organisms/cities` |
| BOT · City shortlist form | 1112:2434 | 1115:2647 | Organisms/Shortlist form | `organisms/shortlist-form` |
| BOT · CTA plan your team | 1112:2582 | 1115:2796 | Organisms/Expert (BOT CTA) | `organisms/expert` |

## Library components

| Figma component (📚 Library) | Properties | Storybook | Call |
|---|---|---|---|
| **Button** 1030:5717 | Kind × Mode × State | Atoms/Button | `button({ kind, mode, state })` |
| **Hero / Service** 969:1164 | Breakpoint × Content × Image | Organisms/Hero | `hero({ content, image, imageMobile })` |
| Breadcrumb 528:53 | — | Molecules/Breadcrumb | `breadcrumb()` |
| Logo/DAC.digital 527:15, · On dark 915:4785 | — | Atoms/Logo | `logo()` |
| Form field 605:1041, Radio 605:1049 | — | Molecules/Form field, Atoms/Form controls | `formField()` |
| Footer 529:78 | — | Organisms/Footer | `siteFooter()` |
| Header (live site · WIP) 528:21 | — | Organisms/Header (WIP) | not final |

Property values are the same words in both places, in Figma with a capital letter: Kind=Primary ↔ `kind: "primary"`, Mode=Dark ↔ `mode: "dark"` (the ground the button sits on), Content=Short ↔ `content: "short"`, Image=Gradient cover ↔ `image.kind: "cover"`. Breakpoint=Mobile is the stacked layout below 1280 px. The Figma property Show description (a description in the Short hero, used on the other service pages) is not in the code yet.

**Button (legacy · live site)** 527:78 is the gradient button of the current site. Only the live-site header still uses it. Do not use it in new layouts.

## Tokens

Every Figma variable that has a CSS counterpart shows it in Dev Mode (code syntax) and in its description, for example `var(--color-ink)`. Variables and styles marked **Legacy** in their description are not in the code: do not use them.

| Figma | CSS | File |
|---|---|---|
| Variables › Primitives (brand colors, tints 80/60/40, neutrals, gradient start/end, coral) | `--color-*`, `--gradient-brand-*` | `src/tokens/colors.css` |
| Variables › Tokens (text, surface, border, brand, icon) | semantic aliases, e.g. `--text-primary`, `--surface-ground` | `src/tokens/colors.css` |
| Variables › Spacing & Radius | `--space-1` … `--space-9`, `--radius-*` | `src/tokens/spacing.css` |
| Variables › Typography (modes Desktop / Tablet / Mobile) | `--fs-*`, `--fw-*`, `--font-family` | `src/tokens/typography.css` |
| Variables › Layout (modes Mobile / Tablet / Desktop) | `--grid-cols`, `--grid-gutter`, `--page-margin`, `--content-max`, `--section-pad`, `--heading-gap` | `src/tokens/grid.css` |
| Text styles Brand/H1 … H5, P Big, P Base, Caption, Label | `.dac-h1` … `.dac-h5`, `.dac-p-big`, `.dac-p`, `.dac-caption`, `.dac-label` | `src/styles/base.css` |
| Effect styles Effects/Button glow, · on dark | `--glow-primary*`, `--glow-primary-dark*` | `src/tokens/spacing.css` |
| Effect style Shadow/lg | `--shadow-elevated` | `src/tokens/spacing.css` |

Two names differ on purpose:

- Figma `text/secondary` is #7A7A7A, which is `--text-muted` in code. Code `--text-secondary` is Ink Soft #4A4A4A, used for secondary body text to reach WCAG AA.
- Figma `border/strong` is #ABABAB (`--color-faint`). Code `--border-strong` is Ink.

Mobile frames in Figma use the next text style down for the two largest headings: the hero H1 is Brand/H2 (36) and section titles are Brand/H3 (28). In code that is simply `.dac-h1` and `.dac-h2` at the mobile size.

## When Figma and code disagree

The approved Figma frame decides the look, this repository decides the implementation. Report the difference to the designer instead of picking one side.
