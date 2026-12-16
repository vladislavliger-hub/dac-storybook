# Buttons and links

One system for the whole site. All buttons are pills, 48 px high, label 14 px bold, horizontal padding 24 px, gap 12 px between label and icon. The arrow is the **short arrow** (16 × 16, path `M2.5 8H13.5M9.5 4L13.5 8L9.5 12`, stroke 1.8, round caps) drawn with the brand gradient. The same arrow is used everywhere, always horizontal.

## Types

| Type | Light ground | Dark ground | Use |
|---|---|---|---|
| **Primary** | ink fill, white label, 1 px gradient outline, glow: 2 px ink ring + soft coral inner glow | white fill, ink label, 1 px gradient outline, glow: 2 px white ring + soft white outer glow | the main action of a block, max one per block |
| **Secondary** | transparent, 1 px ink outline, ink label | transparent, 1 px white outline, white label | a second action next to a primary |
| **Link** | ink label + gradient arrow | white label + gradient arrow | "read more", inline navigation |
| **Submit** | primary light with a send icon (white) instead of the arrow | not used | forms |

## States

| State | Primary | Secondary | Link | Submit |
|---|---|---|---|---|
| Default | as above | as above | as above | as above |
| Hover | glow stronger, arrow moves 4 px right | outline becomes the gradient, arrow moves 4 px | underline, arrow moves 4 px | as primary |
| Focus (keyboard) | 2 px Cool Blue ring, 2 px offset | same | same | same |
| Active (pressed) | glow almost gone, scale 0.97 | gradient outline + light fill | opacity 0.7 | loading: spinner instead of the icon, label at 70% |
| Disabled | grey fill (#EDEDEF light, #4A4A4A dark), faint label, no outline or glow | faint outline and label | none (links are not disabled) | grey, no glow |

Focus uses `:focus-visible`, so mouse clicks do not show the ring. Hover and focus are different states. The design must also work without hover (touch screens).

## Rules

- Label: max about 25 characters, one line. Start with a verb ("Book a consulting call", "Read the full case study").
- One primary button per block. A second action is secondary or a link.
- Do not put two buttons with the same weight side by side.
- The arrow means "go somewhere". Forms use the send icon. Do not use diagonal arrows.
- Never put a button on the gradient.
- Buttons are `<a>` when they navigate and `<button>` when they act.

## Motion

Hover, focus and press use CSS transitions: `--duration-fast` (120 ms) for color and opacity, `--duration-base` (180 ms) for glow and the arrow shift, easing `--ease-standard`. With `prefers-reduced-motion: reduce` the arrow does not move and there is no scale.
