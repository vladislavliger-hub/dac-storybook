import "./foundations.css";

// Read a token and normalise it to #RRGGBB (the build minifies hex values, e.g. #FF5500 -> #f50).
const probe = () => {
  let el = document.getElementById("sb-color-probe");
  if (!el) {
    el = document.createElement("span");
    el.id = "sb-color-probe";
    el.hidden = true;
    document.body.appendChild(el);
  }
  return el;
};
const toRgb = (value) => {
  const el = probe();
  el.style.color = "";
  el.style.color = value;
  const match = getComputedStyle(el).color.match(/[\d.]+/g) || ["0", "0", "0"];
  return match.slice(0, 3).map(Number);
};
const rgbToHex = (rgb) => `#${rgb.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
const token = (name) => rgbToHex(toRgb(getComputedStyle(document.documentElement).getPropertyValue(name).trim()));
const hexToRgb = (hex) => toRgb(hex);

// Same math as color-mix(in srgb, base p%, #fff)
const tint = (hex, percent) => rgbToHex(hexToRgb(hex).map((c) => c * (percent / 100) + 255 * (1 - percent / 100)));

const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const swatch = ({ name, hex, use = "", fill = `var(${name})` }) => `
  <figure class="sb-swatch">
    <div class="sb-swatch__chip" style="background: ${fill}"></div>
    <figcaption>
      <code class="sb-code">${name}</code>
      <span class="sb-swatch__hex">${hex}</span>
      ${use ? `<span class="sb-swatch__use">${use}</span>` : ""}
    </figcaption>
  </figure>`;

const HUES = [
  ["--color-orange", "Orange (primary hue)"],
  ["--color-pink", "Pink"],
  ["--color-cool-blue", "Cool Blue, focus ring"],
  ["--color-light-blue", "Light Blue"],
  ["--color-turquoise", "Fresh Turquoise"],
  ["--color-ice-blue", "Ice Blue"],
  ["--color-grey", "Grey"],
];

const NEUTRALS = [
  ["--color-ink", "text on light, dark panels"],
  ["--color-ink-soft", "secondary text on light, lines on dark"],
  ["--color-muted", "captions on light, control outlines"],
  ["--color-faint", "secondary text on dark"],
  ["--color-line", "hairlines on light, breadcrumb band"],
  ["--color-surface", "page"],
  ["--color-surface-2", "sunken sections, form fields"],
  ["--color-surface-3", "disabled fills"],
  ["--color-coral", "button glow, error outline (not for text)"],
];

export default {
  title: "Foundations/Colors",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "The Infomotion palette applied 1:1 (`src/tokens/colors.css`): seven brand hues with 80/60/40 tints, neutrals, coral for the button glow and the brand gradient. " +
          "No muted or darkened brand colors and no extra tints. Components use the semantic tokens (`--text-primary`, `--surface-ground`, ...), which switch with the color mode.",
      },
    },
  },
};

export const BrandHues = {
  name: "Brand hues and tints",
  render: () =>
    `<div class="sb-stack">` +
    HUES.map(([name, use]) => {
      const base = token(name);
      const tints = [80, 60, 40].map((p) => swatch({ name: `${name}-${p}`, hex: tint(base, p) })).join("");
      return `<div class="sb-swatch-row">${swatch({ name, hex: base, use })}${tints}</div>`;
    }).join("") +
    `</div>`,
};

export const Neutrals = {
  render: () =>
    `<div class="sb-swatch-grid">` +
    NEUTRALS.map(([name, use]) => swatch({ name, hex: token(name), use })).join("") +
    `</div>`,
};

export const Gradient = {
  name: "Brand gradient",
  render: () =>
    `<div class="sb-swatch-grid">` +
    swatch({
      name: "--gradient-brand",
      hex: `120deg, ${token("--gradient-brand-start")} to ${token("--gradient-brand-end")}`,
      use: "accent only: heading highlight, strips, markers, button outline and arrow, icon strokes",
      fill: "var(--gradient-brand)",
    }) +
    `</div><p class="sb-note">Rules for the gradient: Foundations / Gradient.</p>`,
};

export const ColorModes = {
  name: "Color modes",
  render: () => {
    const rows = [
      ["--text-primary", "--color-ink", "--color-white"],
      ["--text-secondary", "--color-ink-soft", "--color-faint"],
      ["--text-muted", "--color-muted", "--color-faint"],
      ["--surface-ground", "--color-surface (or --color-surface-2 sunken)", "--color-ink"],
      ["--border-subtle", "--color-line", "--color-ink-soft"],
      ["--border-strong", "--color-ink", "--color-white"],
    ];
    return (
      `<table class="sb-table"><thead><tr><th>Semantic token</th><th>Light (default)</th><th>Dark (.dac-section--dark)</th></tr></thead><tbody>` +
      rows.map(([a, b, c]) => `<tr><td><code>${a}</code></td><td><code>${b}</code></td><td><code>${c}</code></td></tr>`).join("") +
      `</tbody></table>` +
      `<div class="sb-modes">
        <div class="dac-section">${"<p class=\"dac-h4\">Light</p><p>Ink text on white.</p>"}</div>
        <div class="dac-section dac-section--sunken"><p class="dac-h4">Sunken</p><p>Ink text on #F6F6F7.</p></div>
        <div class="dac-section dac-section--dark"><p class="dac-h4">Dark</p><p style="color: var(--text-secondary)">White text, faint secondary text.</p></div>
      </div>`
    );
  },
};

export const Contrast = {
  name: "Text contrast (WCAG AA)",
  render: () => {
    const pairs = [
      ["--color-ink", "--color-surface"],
      ["--color-ink-soft", "--color-surface"],
      ["--color-muted", "--color-surface"],
      ["--color-ink", "--color-surface-2"],
      ["--color-ink-soft", "--color-line"],
      ["--color-white", "--color-ink"],
      ["--color-faint", "--color-ink"],
      ["--color-white", "--gradient-brand-start"],
    ];
    return (
      `<table class="sb-table"><thead><tr><th>Text</th><th>Ground</th><th>Ratio</th><th>Body text (4.5:1)</th><th>Large text (3:1)</th></tr></thead><tbody>` +
      pairs
        .map(([fg, bg]) => {
          const ratio = contrast(token(fg), token(bg));
          const ok = (min) => (ratio >= min ? "pass" : "fail");
          return `<tr><td><code>${fg}</code></td><td><code>${bg}</code></td><td>${ratio.toFixed(2)}:1</td><td>${ok(4.5)}</td><td>${ok(3)}</td></tr>`;
        })
        .join("") +
      `</tbody></table><p class="sb-note">#7A7A7A on white is 4.3:1, just below 4.5:1 for normal text, so the components use #4A4A4A for form labels, stat labels and the current breadcrumb item. Small white text on the gradient is not allowed (3.23:1).</p>`
    );
  },
};
