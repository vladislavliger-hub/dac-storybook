# DAC.digital Storybook

Components for the new DAC.digital website in plain HTML and CSS on shared design tokens, documented in Storybook. This repository is the code handoff for the Astro build: copy a component's markup and CSS into the site, the class names and tokens stay the same.

**Live Storybook:** https://vladislavliger-hub.github.io/dac-storybook/

## Run it

Requires Node.js 22 or newer.

```sh
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build in storybook-static/
```

Every push to `main` builds the Storybook and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

## Structure

```
docs/                 rules in Markdown, the source of truth (shown in Storybook under Docs)
public/img/           images, one folder per section (brand/ holds the logos)
src/
  tokens/             colors, typography, spacing, grid, motion (CSS custom properties)
  styles/             base.css (reset, type classes, focus, motion), grid.css (container, grid, sections)
  utils/              icon.js (Lucide), asset.js (image paths), html.js (nbsp, highlight, cx), reveal.js (scroll reveal)
  docs/               Introduction, the Markdown pages and the Foundations pages
  components/
    atoms/            button, eyebrow, logo, tag, divider, input, textarea, select, checkbox, radio
    molecules/        section heading, stat, breadcrumb, form field
    organisms/        page sections (hero, benefits, contact, footer, ...)
    templates/        page layouts
    pages/            real pages (Eye Tracking)
```

Each component folder holds `<name>.js` (a function that returns HTML), `<name>.css` and `<name>.stories.js`. Components are grouped by atomic design: Foundations, Atoms, Molecules, Organisms, Templates, Pages.

## Rules

- [Decisions](docs/decisions.md): what was agreed in the design reviews.
- [Foundations](docs/foundations.md): grid, color, gradient, typography, spacing, imagery, icons.
- [Buttons](docs/buttons.md): the button system and its states.
- [Motion](docs/motion.md): hover, press and scroll reveal.
- [Usage rules](docs/usage-rules.md): building a page, content limits, responsive behaviour, accessibility.
- [Astro handoff](docs/handoff-astro.md): porting a component to Astro.
- [Figma map](docs/figma-map.md): Figma frames, components and tokens matched to the stories and the code.
- [Contributing](CONTRIBUTING.md): code conventions.

In short: 12 / 8 / 4 column grid, Nunito Sans, the Infomotion palette 1:1, the gradient as an accent only, sharp corners (pill buttons and 8 px fields only), no shadows except the button glow, Lucide icons with a 2 px stroke, WCAG AA.

## Design source

Figma file "Blog and Case Study Covers Design" (access on request): the Eye Tracking service page for desktop and mobile, the hero variants and the button system (variant C, "Glow outline + gradient arrow"). Component stories name the Figma node they come from, for example the button states table 905:4869, the breadcrumb 918:5107, the hero 969:1164 and the contact form 918:5463. Text is copied from Figma verbatim. The full Figma-to-code map (every block of the Eye Tracking page, the library components and the tokens) is in [docs/figma-map.md](docs/figma-map.md).

## Status

| Status | Meaning |
|---|---|
| Ready | built from the approved design; use it |
| WIP | the design is not final; the story is a placeholder. Do not build from it |

Work in progress: header and mega menu, mobile menu, the AI image label, page types other than the service page, motion for menus, accordions and sliders.

## Licenses

Third-party notices (Lucide ISC and Feather MIT, Motion MIT, Nunito Sans OFL) are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
