import "./trusted-by.css";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

export const TRUSTED_BY_TONES = ["color", "grayscale"];

/** Client logos of the Eye Tracking page, in the Figma order. Files are the raster images from Figma. */
export const TRUSTED_BY_LOGOS = [
  { name: "Thales", src: "trusted-by/thales.png", width: 100, height: 12 },
  { name: "Philips", src: "trusted-by/philips.jpg", width: 100, height: 100 },
  { name: "Bosch", src: "trusted-by/bosch.png", width: 100, height: 22 },
  { name: "Arrowhead Tools", src: "trusted-by/arrowhead-tools.png", width: 200, height: 197 },
  { name: "BMW", src: "trusted-by/bmw.png", width: 100, height: 100 },
  { name: "CISC", src: "trusted-by/cisc.png", width: 100, height: 38 },
  { name: "Nokia", src: "trusted-by/nokia.jpg", width: 100, height: 45 },
  { name: "Volvo", src: "trusted-by/volvo.png", width: 100, height: 100 },
  { name: "Denso", src: "trusted-by/denso.jpg", width: 100, height: 100 },
];

/**
 * Trusted by: a hairline, a short title and a strip of client logos (Figma desktop 918:5133, mobile 918:5576).
 * Every logo sits centred in a box of the same size (72 x 48 desktop, 88 x 48 tablet and mobile),
 * scaled with object-fit: contain, so no logo dominates.
 * White ground only: some logo files are JPEGs with a white background.
 *
 * @param {object} props
 * @param {string} [props.title="Already trusted us"] H2 in H3 size, one line
 * @param {Array<{name: string, src: string, width?: number, height?: number}>} [props.logos]
 *   `name` is the alt text; `src` is a path for asset()
 * @param {"color"|"grayscale"} [props.tone="color"] logos as supplied (Figma) or in grayscale
 * @param {boolean} [props.divider=true] hairline above the strip; the section then joins the white section before it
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
 * The logo list on its own (fixed boxes, object-fit: contain).
 * @param {Array<{name: string, src: string, width?: number, height?: number}>} [logos]
 */
export const logoStrip = (logos = TRUSTED_BY_LOGOS) =>
  `<ul class="dac-trusted-by__logos" data-reveal>` +
  logos
    .map(
      (logo) =>
        `<li class="dac-trusted-by__logo">` +
        `<img class="dac-trusted-by__image" src="${asset(logo.src)}" alt="${logo.name}"` +
        (logo.width ? ` width="${logo.width}" height="${logo.height}"` : "") +
        ` loading="lazy" decoding="async">` +
        `</li>`,
    )
    .join("") +
  `</ul>`;
