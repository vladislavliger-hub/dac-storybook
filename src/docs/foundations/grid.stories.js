import "./foundations.css";
import { tablet, mobile } from "../story-helpers.js";

const FRAMES = [
  { name: "Desktop", width: 1440, cols: 12, gutter: 24, margin: 96 },
  { name: "Tablet", width: 768, cols: 8, gutter: 24, margin: 32 },
  { name: "Mobile", width: 390, cols: 4, gutter: 16, margin: 16 },
];

const frame = ({ name, width, cols, gutter, margin }) => {
  const col = (width - 2 * margin - (cols - 1) * gutter) / cols;
  const pct = (px) => `${(px / width) * 100}%`;
  const columns = Array.from({ length: cols }, (_, i) => {
    const left = margin + i * (col + gutter);
    return `<span class="sb-frame__col" style="left: ${pct(left)}; width: ${pct(col)}"></span>`;
  }).join("");
  return `
    <figure style="margin: 0; width: ${(width / 1440) * 100}%; min-width: 180px">
      <div class="sb-frame" style="aspect-ratio: ${width} / 220"><div class="sb-frame__cols">${columns}</div></div>
      <figcaption class="sb-frame__caption"><strong>${name} ${width}</strong>: ${cols} columns of ${Number.isInteger(col) ? col : col.toFixed(1)} px, gutter ${gutter} px, margin ${margin} px</figcaption>
    </figure>`;
};

const cell = (text, style = "") => `<div class="sb-grid-demo__cell" style="${style}">${text}</div>`;

const liveDemo = () => `
  <div class="sb-grid-demo">
    <div class="dac-container">
      <div class="dac-grid" style="row-gap: var(--grid-gutter)">
        ${cell("<strong>Text</strong><br><code>--col-lg: 1 / span 5</code><br>columns 1 to 5 on desktop, full width below", "--col-lg: 1 / span 5")}
        ${cell("<strong>Image</strong><br><code>--col-lg: 7 / -1</code><br>from column 7; column 6 stays empty", "--col-lg: 7 / -1; min-height: 160px")}
        ${cell("Card<br><code>--col-md: span 4; --col-lg: span 3</code>", "--col-md: span 4; --col-lg: span 3")}
        ${cell("Card<br><code>--col-md: span 4; --col-lg: span 3</code>", "--col-md: span 4; --col-lg: span 3")}
        ${cell("Card<br><code>--col-md: span 4; --col-lg: span 3</code>", "--col-md: span 4; --col-lg: span 3")}
        ${cell("Card<br><code>--col-md: span 4; --col-lg: span 3</code>", "--col-md: span 4; --col-lg: span 3")}
      </div>
    </div>
  </div>`;

const CODE = `<section class="dac-section">
  <div class="dac-container">
    <div class="dac-grid">
      <div class="dac-hero__text">...</div>   <!-- columns 1 to 5 -->
      <figure class="dac-hero__media">...</figure> <!-- from column 7 -->
    </div>
  </div>
</section>

/* Mobile first: every child of .dac-grid spans all columns by default */
.dac-hero__text  { --col-lg: 1 / span 5; }
.dac-hero__media { --col-lg: 7 / -1; }
.dac-card        { --col-md: span 4; --col-lg: span 3; }`;

export default {
  title: "Foundations/Grid",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Every block sits on a visible column grid: **12 columns on desktop, 8 on tablet, 4 on mobile** (`src/tokens/grid.css`, utilities in `src/styles/grid.css`). " +
          "Breakpoints: mobile below 768 px, tablet 768 to 1279 px, desktop 1280 px and wider. Content is max 1248 px wide and centred; section backgrounds run to the edge. " +
          "Turn on the column overlay with **Grid** in the toolbar.",
      },
    },
  },
};

export const Frames = {
  name: "Design frames",
  render: () => `<div class="sb-stack">${FRAMES.map(frame).join("")}</div>`,
};

export const Rules = {
  render: () => `
    <ol class="dac-p" style="padding-left: 1.4em; display: grid; gap: var(--space-2); max-width: 75ch">
      <li><strong>Everything snaps to columns.</strong> Text blocks, images, cards and dividers start and end on column lines.</li>
      <li><strong>Leave a column of air</strong> between a text column and an image: text in columns 1 to 5, image from column 7. Column 6 stays empty.</li>
      <li><strong>Images may bleed</strong> to the right edge of the screen from a column line (hero, media blocks). They never start between columns.</li>
      <li><strong>Line length</strong>: body text max about 75 characters (columns 1 to 5 or 1 to 6 on desktop).</li>
      <li>Neighbouring sections share the same column divisions, so edges line up down the page.</li>
    </ol>
    <table class="sb-table" style="margin-top: var(--space-5)">
      <thead><tr><th>Token</th><th>Mobile</th><th>Tablet</th><th>Desktop</th></tr></thead>
      <tbody>
        <tr><td><code>--grid-cols</code></td><td>4</td><td>8</td><td>12</td></tr>
        <tr><td><code>--grid-gutter</code></td><td>16 px</td><td>24 px</td><td>24 px</td></tr>
        <tr><td><code>--page-margin</code></td><td>16 px</td><td>32 px</td><td>clamp(32px, 6.667vw, 96px)</td></tr>
        <tr><td><code>--content-max</code></td><td colspan="3">1248 px</td></tr>
      </tbody>
    </table>`,
};

export const Placement = {
  name: "Placing items (live)",
  render: () =>
    liveDemo() +
    `<div class="dac-container"><pre class="sb-code" style="margin-block: var(--space-5); white-space: pre-wrap">${CODE.replace(/</g, "&lt;")}</pre></div>`,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Wrap content in `.dac-container` and `.dac-grid`. Each direct child spans all columns by default; set `--col` (all sizes), `--col-md` (768+) and `--col-lg` (1280+) to place it on column lines.",
      },
    },
  },
};

export const PlacementTablet = {
  name: "Placing items (tablet)",
  render: () => liveDemo(),
  globals: tablet,
  parameters: { layout: "fullscreen" },
};

export const PlacementMobile = {
  name: "Placing items (mobile)",
  render: () => liveDemo(),
  globals: mobile,
  parameters: { layout: "fullscreen" },
};
