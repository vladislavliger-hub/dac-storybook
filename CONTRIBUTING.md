# Contributing: code conventions

## Stack

- Storybook with the `@storybook/html-vite` framework, Vite, plain ES modules and CSS. No UI framework.
- Fonts: `@fontsource/nunito-sans`. Icons: `lucide-static`. Motion: `motion`.
- Do not add dependencies without agreeing first.

## Structure

```
src/
  tokens/        colors.css, typography.css, spacing.css, grid.css, motion.css, index.css
  styles/        base.css (reset, body, headings, container and grid utilities)
  utils/         icon.js (Lucide helper), asset.js (image paths), html.js (helpers)
  docs/          *.mdx pages (Introduction, Foundations, Rules)
  components/
    atoms/       button, link, icon, eyebrow, logo, tag, input, ...
    molecules/   stat, breadcrumb, form-field, card, person-card, ...
    organisms/   hero, intro, trusted-by, devices, ..., contact, footer, header (WIP)
    templates/   service-page
    pages/       eye-tracking
public/img/      images, one folder per section
docs/            rules in Markdown (shown in Storybook under Docs)
```

Each component folder holds `<name>.js`, `<name>.css` and `<name>.stories.js`.

## Components

- A component is a pure function that takes props and returns an HTML string:
  ```js
  import "./stat.css";
  export const stat = ({ icon, value, label }) => `<div class="dac-stat">...</div>`;
  ```
- Compose by calling other components (`${button({ label, href })}`).
- Props have defaults with the real content of the Eye Tracking page, so `component()` renders a meaningful example.
- Markup is semantic HTML (`section`, `h2`, `ul`, `a`, `button`, `figure`). Images always have `alt`.
- Names follow the module catalogue used in the Astro build where one exists (for example `hero-page`, `stats-row`, `logo-strip`, `person-cards`, `process-steps`, `tech-stack`, `cta-block`, `contact-form`, `site-footer`). The story `parameters.docs.description` names the catalogue module.

## CSS

- Class names: `dac-<block>`, `dac-<block>__<element>`, `dac-<block>--<modifier>`. One block per file.
- Use tokens only (`var(--space-6)`, `var(--color-ink)`). No raw hex values, no `!important`.
- Mobile first: base styles for mobile, then `@media (min-width: 768px)` and `@media (min-width: 1280px)`.
- Layout on the grid: wrap content in `.dac-container`, use `.dac-grid` (4/8/12 columns from tokens) and `grid-column` to place items on column lines.
- Corners: 0 everywhere except buttons (pill), form fields (8 px), tags (4 px).
- No shadows except the button glow.
- Color modes: light by default; dark with the `dac-section--dark` modifier on the section.
- Transitions only with motion tokens; wrap movement in `@media (prefers-reduced-motion: no-preference)`.

## Stories

- Titles follow atomic design: `Foundations/...`, `Atoms/...`, `Molecules/...`, `Organisms/...`, `Templates/...`, `Pages/...`.
- Every component has `tags: ["autodocs"]`, `argTypes` for its variants, and a story per meaningful variant.
- Organisms also have `Tablet` and `Mobile` stories using `globals: { viewport: { value: "tablet" } }` and `"mobile"`.
- Components that are not designed yet are titled `... (WIP)` and render a clear placeholder.

## Images

- Put images in `public/img/<section>/`. Reference them with `asset("section/file.jpg")` from `src/utils/asset.js` (relative paths, so the build works under a sub path on GitHub Pages).
- Prefer `.webp` or `.jpg` for photos, `.svg` for logos when available. Keep photos under 300 kB.

## Content

- Copy the text from the Figma design verbatim. Do not invent numbers, names or claims.
- Headings: non-breaking space before the last word, no period at the end.
