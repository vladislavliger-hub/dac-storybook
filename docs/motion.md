# Motion

## Recommendation

1. **CSS transitions** for every state change: hover, focus, press, open and close. No library needed. Durations and easings are tokens in `src/tokens/motion.css`.
2. **Motion** (motion.dev, MIT license, vanilla JS) for scroll reveals and short sequences. Use `inView` (about 0.5 kB) and the mini `animate` (about 3 kB). It works in Astro islands and in plain scripts, and it respects reduced motion.
3. **Astro View Transitions** (`<ClientRouter />`) for page transitions, if wanted later. No extra dependency.

Not recommended: GSAP (heavier, its own license terms), AOS and other attribute-based scroll libraries (dated, hard to control).

## Tokens

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 120 ms | color, opacity |
| `--duration-base` | 180 ms | glow, arrow shift, small moves |
| `--duration-slow` | 320 ms | reveals, panels |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | most transitions |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | elements entering |

## Where motion is used

| What | Motion | Reduced motion |
|---|---|---|
| Button hover | glow, arrow moves 4 px | color only |
| Button press | scale 0.97 | none |
| Link hover | underline, arrow moves 4 px | underline only |
| Card with a link | lift 2 px, outline gets darker | outline only |
| Section reveal on scroll | fade in and move up 16 px, once, 320 ms, stagger 60 ms between items | no animation |
| Accordion, menu, tabs | work in progress | no animation |

Rules:

- Animate only `opacity` and `transform` (and `box-shadow` for the button glow).
- Reveal each element once. Never animate text that is already readable above the fold (the hero is static).
- No parallax, no auto-playing motion longer than 5 s without a pause control.
- Always check `prefers-reduced-motion: reduce`.

## Example: scroll reveal

```js
import { inView, animate } from "motion";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  inView("[data-reveal]", (el) => {
    animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.32, ease: [0, 0, 0.2, 1] });
  }, { amount: 0.2 });
}
```

Mark blocks with `data-reveal`. Without JavaScript they stay visible.
