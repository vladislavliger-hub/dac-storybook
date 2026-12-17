import "./trusted-by.css";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

export const TRUSTED_BY_TONES = ["color", "grayscale"];

// Logo box in Figma (desktop): 152 x 72. Logo sizes below are in Figma pixels inside that box,
// so each logo keeps the optical size the designer gave it (same visual weight, not the same width).
// Some files have transparent or white padding (Philips, Nokia, Denso) and are drawn larger; the box clips them.
const BOX_W = 152;
const BOX_H = 72;

/**
 * Client logos of the Eye Tracking page, in the Figma order. Files are the raster images from Figma.
 * `size` is [width, height] in Figma pixels in the 152 x 72 box.
 */
export const TRUSTED_BY_LOGOS = [
  { name: "Thales", src: "trusted-by/thales.png", size: [106, 13] },
  { name: "Philips", src: "trusted-by/philips.jpg", size: [50, 50] },
  { name: "Bosch", src: "trusted-by/bosch.png", size: [88, 19] },
  { name: "Arrowhead Tools", src: "trusted-by/arrowhead-tools.png", size: [45, 44] },
  { name: "BMW", src: "trusted-by/bmw.png", size: [38, 38] },
  { name: "CISC", src: "trusted-by/cisc.png", size: [74, 28] },
  { name: "Nokia", src: "trusted-by/nokia.jpg", size: [119, 54] },
  { name: "Volvo", src: "trusted-by/volvo.png", size: [38, 38] },
  { name: "Denso", src: "trusted-by/denso.jpg", size: [76, 76] },
];

const percent = (value, total) => `${Math.round((value / total) * 1000) / 10}%`;

/**
 * Trusted by: a hairline, a short title and a grid of client logos (Figma desktop 918:5133, mobile 918:5576).
 * Every logo sits in an equal fixed box (no outline, no fill) at its own optical size, in color,
 * the same way as the logos in the Tech stack.
 * White ground only: some logo files are JPEGs with a white background.
 *
 * @param {object} props
 * @param {string} [props.title="Already trusted us"] H2 in H3 size, one line
 * @param {Array<{name: string, src: string, size?: [number, number]}>} [props.logos]
 *   `name` is the alt text; `src` is a path for asset(); `size` is [width, height] in Figma pixels in the 152 x 72 box
 * @param {"color"|"grayscale"} [props.tone="color"] logos as supplied (Figma) or in grayscale
 * @param {boolean} [props.divider=true] hairline above the grid; the section then joins the white section before it
 * @param {string} [props.className=""]
 */
export const trustedBy = ({
  title = "Already trusted us",
  logos = TRUSTED_BY_LOGOS,
  tone = "color",
  divider = true,
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    "dac-trusted-by",
    divider && "dac-trusted-by--divider",
    tone === "grayscale" && "dac-trusted-by--grayscale",
    className,
  )}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  (divider ? `<hr class="dac-trusted-by__divider">` : "") +
  `<h2 class="dac-trusted-by__title">${nbsp(title)}</h2>` +
  logoStrip(logos) +
  `</div></div></section>`;

/**
 * The logo grid on its own: equal fixed boxes, each logo at its optical size.
 * @param {Array<{name: string, src: string, size?: [number, number]}>} [logos]
 *   `size` defaults to 80 x 32 in the 152 x 72 box
 */
export const logoStrip = (logos = TRUSTED_BY_LOGOS) =>
  `<ul class="dac-trusted-by__logos" data-reveal>` +
  logos
    .map(
      ({ name, src, size = [80, 32] }) =>
        `<li class="dac-trusted-by__logo" style="--logo-w: ${percent(size[0], BOX_W)}; --logo-h: ${percent(size[1], BOX_H)}">` +
        `<img class="dac-trusted-by__image" src="${asset(src)}" alt="${name}" loading="lazy" decoding="async">` +
        `</li>`,
    )
    .join("") +
  `</ul>`;
