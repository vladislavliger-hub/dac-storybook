# Handoff to the Astro build

The components here are plain HTML and CSS on shared tokens. Storybook has no stable Astro renderer, so the components are written as small template functions that return HTML. Porting one to Astro is a copy of its markup.

## What to take

| From this repo | Into the Astro project |
|---|---|
| `src/tokens/*.css` | global styles, imported once in the base layout |
| `src/styles/base.css`, `src/styles/grid.css` | global styles |
| `src/components/**/<name>.css` | the component's `<style is:global>` or a shared stylesheet |
| `src/components/**/<name>.js` | the markup in the template literal becomes the `.astro` template; the function parameters become `Astro.props` |
| `public/img/**` | `src/assets/` (use `<Image />` for responsive sizes) |

## Porting a component

```js
// src/components/organisms/hero/hero.js (here)
export const hero = ({ title, image, content = "full" }) => `
  <section class="dac-hero dac-hero--${content}"> ... ${title} ... </section>`;
```

```astro
---
// src/components/Hero.astro (Astro)
const { title, image, content = "full" } = Astro.props;
---
<section class={`dac-hero dac-hero--${content}`}> ... <Fragment set:html={title} /> ... </section>
```

Class names (`dac-` prefix, BEM) stay the same, so the CSS works unchanged.

## Icons

Use Lucide in Astro with `@lucide/astro` or inline SVGs from `lucide-static`. Always pass `stroke-width="2"` and `absoluteStrokeWidth`.

## Fonts

`@fontsource/nunito-sans` (weights 400, 600, 700). No Google Fonts CDN.

## Motion

See `motion.md`: CSS transitions for states, Motion (`inView`, `animate`) for reveals.

## Working with an AI assistant

Point the assistant at this repository. Each component folder has the markup, the CSS and a `.stories.js` file whose args list every variant. The rules in `docs/` are the source of truth for spacing, color, gradient use and content limits.
