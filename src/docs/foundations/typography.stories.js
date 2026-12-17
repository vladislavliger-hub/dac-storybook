import "./foundations.css";
import { highlight, nbsp } from "../../utils/html.js";

const STYLES = [
  { name: "H1", className: "dac-h1", sizes: [48, 40, 34], weight: "600", lh: "1.15", sample: "Custom AI Eye Tracking Software Development", phrase: "AI Eye Tracking" },
  { name: "H2", className: "dac-h2", sizes: [36, 32, 28], weight: "600", lh: "1.2", sample: "See a Variety of Applications for Gaze Estimation", phrase: "Gaze Estimation" },
  { name: "H3", className: "dac-h3", sizes: [28, 26, 24], weight: "600", lh: "1.25", sample: "Eye tracking without dedicated hardware" },
  { name: "H4", className: "dac-h4", sizes: [22, 22, 20], weight: "600", lh: "1.3", sample: "Healthcare and Diagnostics" },
  { name: "H5", className: "dac-h5", sizes: [18, 18, 18], weight: "700", lh: "1.35", sample: "No Extra Hardware Required" },
  { name: "P big", className: "dac-p-big", sizes: [22, 20, 18], weight: "400", lh: "1.45", sample: "We are able to achieve market-standard accuracy without the need for dedicated hardware." },
  { name: "P", className: "dac-p", sizes: [17, 17, 16], weight: "400", lh: "1.55", sample: "Track eye position and eye movement for patient monitoring, cognitive assessment, and disease detection." },
  { name: "Caption", className: "dac-caption", sizes: [13, 13, 13], weight: "400", lh: "1.45", sample: "Target margin of gaze point detection error" },
  { name: "Label (eyebrow)", className: "dac-label", sizes: [13, 13, 12], weight: "700, uppercase, +0.08em", lh: "1.4", sample: "Deep Tech · Computer Vision" },
  { name: "Button", className: "", sizes: [14, 14, 14], weight: "700", lh: "1", sample: "Book a consulting call", style: "font-size: var(--fs-button); font-weight: var(--fw-bold); line-height: var(--lh-button)" },
];

export default {
  title: "Foundations/Typography",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "One family: **Nunito Sans**, self-hosted with `@fontsource/nunito-sans` (400, 600, 700; no Google Fonts CDN). " +
          "Sizes are tokens (`--fs-h1`, ...) that switch at 768 and 1280 px; use the classes `.dac-h1` to `.dac-h5`, `.dac-p-big`, `.dac-p`, `.dac-caption`, `.dac-label`. " +
          "Switch the viewport to see the tablet and mobile sizes.",
      },
    },
  },
};

export const Scale = {
  name: "Type scale",
  render: () =>
    `<div>` +
    STYLES.map(
      (s) => `
      <div class="sb-type-row">
        <div class="sb-type-row__meta">
          <strong>${s.name}</strong><br>
          ${s.className ? `<code class="sb-code">.${s.className}</code><br>` : ""}
          ${s.sizes[0]} / ${s.sizes[1]} / ${s.sizes[2]} px<br>
          weight ${s.weight}, line ${s.lh}
        </div>
        <p class="${s.className}"${s.style ? ` style="${s.style}"` : ""}>${s.className === "dac-h1" || s.className === "dac-h2" ? nbsp(highlight(s.sample, s.phrase)) : s.sample}</p>
      </div>`,
    ).join("") +
    `</div>`,
};

export const SizesTable = {
  name: "Sizes per breakpoint",
  render: () =>
    `<table class="sb-table"><thead><tr><th>Style</th><th>Desktop (1280+)</th><th>Tablet (768 to 1279)</th><th>Mobile (below 768)</th><th>Weight</th><th>Line height</th></tr></thead><tbody>` +
    STYLES.map((s) => `<tr><td>${s.name}</td><td>${s.sizes[0]}</td><td>${s.sizes[1]}</td><td>${s.sizes[2]}</td><td>${s.weight}</td><td>${s.lh}</td></tr>`).join("") +
    `</tbody></table>`,
};

export const Rules = {
  render: () => `
    <ul class="dac-p" style="padding-left: 1.2em; display: grid; gap: var(--space-2); max-width: 75ch">
      <li>Text larger than 20 px is semibold (600), never bold. Headings use -1% tracking.</li>
      <li>No period at the end of a heading.</li>
      <li>No single word on the last line and no short word (a, the, and, of, in, for…) at the end of a line: non-breaking spaces from <code class="sb-code">nbsp()</code> in <code class="sb-code">src/utils/html.js</code>.</li>
      <li>No hyphenation or split words in headings.</li>
      <li>The gradient highlight goes on one key phrase (1 to 3 words) of an H1 or H2 only (<code class="sb-code">highlight()</code>).</li>
      <li>Sentence or title case as in the source content; uppercase only for eyebrow labels.</li>
      <li>Body text max about 75 characters per line.</li>
    </ul>`,
};
