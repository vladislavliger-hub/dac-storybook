import "./foundations.css";

const SPACES = [
  ["--space-1", 4],
  ["--space-2", 8],
  ["--space-3", 12],
  ["--space-4", 16],
  ["--space-5", 24],
  ["--space-6", 32],
  ["--space-7", 48],
  ["--space-8", 64],
  ["--space-9", 96],
];

export default {
  title: "Foundations/Spacing and radius",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Spacing scale 4 to 96 px (`src/tokens/spacing.css`); use only these values. Radius: pill for buttons, 8 px for form fields, 4 px for tags and checkboxes, " +
          "**0 for cards, panels, sections and images**. No shadows on flat surfaces.",
      },
    },
  },
};

export const SpacingScale = {
  name: "Spacing scale",
  render: () =>
    `<div class="sb-stack" style="gap: var(--space-3)">` +
    SPACES.map(
      ([name, px]) =>
        `<div class="sb-space"><code class="sb-code">${name}</code><span>${px} px</span><span class="sb-space__bar" style="width: var(${name})"></span></div>`,
    ).join("") +
    `</div>`,
};

export const SectionRhythm = {
  name: "Section rhythm",
  render: () => `
    <table class="sb-table">
      <thead><tr><th>Token</th><th>Mobile</th><th>Tablet</th><th>Desktop</th><th>Use</th></tr></thead>
      <tbody>
        <tr><td><code>--section-pad</code></td><td>48</td><td>64</td><td>96</td><td>top and bottom padding of a section (<code>.dac-section</code>)</td></tr>
        <tr><td><code>--heading-gap</code></td><td>32</td><td>40</td><td>48</td><td>section heading to content</td></tr>
        <tr><td><code>--grid-gutter</code></td><td>16</td><td>24</td><td>24</td><td>between columns and cards</td></tr>
        <tr><td><code>--page-margin</code></td><td>16</td><td>32</td><td>32 to 96 (96 at 1440)</td><td>left and right page margin</td></tr>
      </tbody>
    </table>`,
};

export const Radius = {
  render: () => `
    <div class="sb-row">
      <div class="sb-radius" style="border-radius: var(--radius-pill)"><span><code class="sb-code">--radius-pill</code><br>buttons</span></div>
      <div class="sb-radius" style="border-radius: var(--radius-md)"><span><code class="sb-code">--radius-md</code> 8 px<br>form fields</span></div>
      <div class="sb-radius" style="border-radius: var(--radius-sm)"><span><code class="sb-code">--radius-sm</code> 4 px<br>tags, checkboxes</span></div>
      <div class="sb-radius" style="border-radius: var(--radius-none)"><span><code class="sb-code">--radius-none</code> 0<br>cards, panels, sections, images</span></div>
    </div>`,
};

export const Elevation = {
  render: () => `
    <ul class="dac-p" style="padding-left: 1.2em; display: grid; gap: var(--space-2); max-width: 75ch">
      <li>No shadows on cards, panels, sections and images. Separate them with grounds (white, #F6F6F7, ink) or a 1 px hairline.</li>
      <li>The button glow is the only shadow on the page (<code class="sb-code">--glow-primary</code> and its variants).</li>
      <li>Elevated layers (dialogs, toasts, tooltips) may use <code class="sb-code">--shadow-elevated</code>. These components are work in progress.</li>
    </ul>`,
};
