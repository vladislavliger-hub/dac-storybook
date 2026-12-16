// Lucide icon helper. One icon library for the whole site: Lucide (ISC license).
// Rules (docs/foundations.md, Icons): stroke 2 px at every size, round caps and joins,
// no fills, currentColor or the brand gradient on the stroke.
import iconNodes from "lucide-static/icon-nodes.json";

// "arrow-right" -> "ArrowRight", "grid-2x2" -> "Grid2x2"
const toPascal = (kebab) =>
  kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

// Lookup table for PascalCase and camelCase names (case insensitive).
const byPascal = new Map(Object.keys(iconNodes).map((kebab) => [toPascal(kebab).toLowerCase(), kebab]));

/** All Lucide icon names in kebab-case, sorted. */
export const iconNames = Object.keys(iconNodes).sort();

/** Resolve "arrow-right", "ArrowRight" or "arrowRight" to the kebab-case name, or "" if unknown. */
export function resolveIconName(name = "") {
  const raw = String(name).trim();
  if (iconNodes[raw]) return raw;
  const lower = raw.toLowerCase();
  if (iconNodes[lower]) return lower;
  return byPascal.get(lower.replace(/[-_\s]/g, "")) || "";
}

const escapeAttr = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

let gradientCount = 0;
const gradientPrefix = `dac-g${Math.random().toString(36).slice(2, 6)}`;
const nextGradientId = () => `${gradientPrefix}-${++gradientCount}`;

// Brand gradient on a 24 x 24 box at 120 degrees (values from Figma icon exports).
const gradientDef = (id, { x1 = 0.17, y1 = 5.17, x2 = 23.83, y2 = 18.83 } = {}) =>
  `<defs><linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse">` +
  `<stop offset="0" stop-color="#FF5308" style="stop-color: var(--gradient-brand-start, #FF5308)"/>` +
  `<stop offset="1" stop-color="#FF27B8" style="stop-color: var(--gradient-brand-end, #FF27B8)"/>` +
  `</linearGradient></defs>`;

const round = (n) => Math.round(n * 1000) / 1000;

const renderNode = ([tag, attrs]) =>
  `<${tag} ${Object.entries(attrs)
    .map(([key, value]) => `${key}="${escapeAttr(value)}"`)
    .join(" ")}/>`;

/**
 * Inline SVG for a Lucide icon.
 * @param {string} name kebab-case ("arrow-right") or PascalCase ("ArrowRight")
 * @param {object} [options]
 * @param {number} [options.size=24] 16 (inline, buttons), 20, 24 (default), 32 (feature and stat icons)
 * @param {boolean} [options.gradient=false] brand gradient on the stroke instead of currentColor
 * @param {string} [options.className=""] extra classes on the <svg>
 * @param {string} [options.label=""] accessible name; without it the icon is aria-hidden
 * @returns {string} SVG markup, or "" if the name is unknown
 */
export function icon(name, { size = 24, gradient = false, className = "", label = "" } = {}) {
  const kebab = resolveIconName(name);
  if (!kebab) {
    console.warn(`[icon] Unknown Lucide icon "${name}". Browse names in Foundations / Icons.`);
    return "";
  }
  // Absolute stroke width: the 24 px viewBox is scaled to `size`, so compensate to keep 2 px on screen.
  const strokeWidth = round((2 * 24) / size);
  const id = gradient ? nextGradientId() : "";
  const stroke = gradient ? `url(#${id})` : "currentColor";
  const a11y = label
    ? `role="img" aria-label="${escapeAttr(label)}"`
    : `aria-hidden="true" focusable="false"`;
  const classes = ["dac-icon", `lucide-${kebab}`, className].filter(Boolean).join(" ");
  return (
    `<svg class="${classes}" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" ` +
    `fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" ${a11y}>` +
    (gradient ? gradientDef(id) : "") +
    iconNodes[kebab].map(renderNode).join("") +
    `</svg>`
  );
}

/**
 * The short arrow used in every button and link (16 x 16, stroke 1.8, always horizontal).
 * @param {object} [options]
 * @param {boolean} [options.gradient=true] brand gradient stroke; false uses currentColor
 */
export function arrowShort({ gradient = true } = {}) {
  const id = gradient ? nextGradientId() : "";
  const stroke = gradient ? `url(#${id})` : "currentColor";
  return (
    `<svg class="dac-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">` +
    (gradient ? gradientDef(id, { x1: 1.49, y1: 5.27, x2: 12.14, y2: 13.72 }) : "") +
    `<path d="M2.5 8H13.5M9.5 4L13.5 8L9.5 12" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</svg>`
  );
}

/** The send icon used by the submit button (16 x 16, stroke 1.8, currentColor). */
export function sendIcon() {
  return (
    `<svg class="dac-send" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">` +
    `<path d="M14.5 1.5L7 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M14.5 1.5L10 14.5L7 9L1.5 6L14.5 1.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</svg>`
  );
}

/** Loading spinner (16 x 16): faint track and a gradient arc. Rotation is done in CSS. */
export function spinnerIcon() {
  const id = nextGradientId();
  return (
    `<svg class="dac-spinner" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">` +
    gradientDef(id, { x1: 7.43, y1: 2.78, x2: 14.77, y2: 7.02 }) +
    `<circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.8"/>` +
    `<path d="M8 1.8A6.2 6.2 0 0 1 14.2 8" stroke="url(#${id})" stroke-width="1.8" stroke-linecap="round"/>` +
    `</svg>`
  );
}
