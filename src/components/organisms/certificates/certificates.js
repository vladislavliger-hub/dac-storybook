import { divider as dividerAtom } from "../../atoms/divider/divider.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";
import "./certificates.css";

/** Certificate and partner badges of the Eye Tracking page, in the Figma order (raster files from Figma). */
export const CERTIFICATES = [
  { src: "certificates/claude-certified-services-partner.png", alt: "Claude Certified Services Partner", width: 180, height: 180 },
  { src: "certificates/iso-27001.png", alt: "ISO 27001 certified", width: 200, height: 206 },
  { src: "certificates/iso-13485.png", alt: "ISO 13485 certified, Quality Management System", width: 200, height: 216 },
  { src: "certificates/clutch-computer-vision-company-2024.png", alt: "Clutch Top Company 2024, Computer Vision Company", width: 200, height: 271 },
  { src: "certificates/clutch-ai-deployment-company-2024.png", alt: "Clutch Top Company 2024, AI Deployment Company", width: 200, height: 271 },
  { src: "certificates/clutch-computer-vision-berlin-2025.png", alt: "Clutch Top Computer Vision Company, Berlin 2025", width: 200, height: 216 },
];

let uid = 0;

/**
 * One badge as a list item. The badge is an image of text, so `alt` repeats what the badge says.
 * @param {{src: string, alt: string, width?: number, height?: number}} badge `src` is a path for asset()
 */
export const certificateBadge = ({ src, alt, width, height }) =>
  `<li class="dac-certificates__item">` +
  `<img class="dac-certificates__badge" src="${asset(src)}" alt="${alt}"` +
  (width ? ` width="${width}" height="${height}"` : "") +
  ` loading="lazy" decoding="async">` +
  `</li>`;

/**
 * Certificates: a row of certificate and partner badges under a hairline
 * (Figma desktop 918:5277, mobile 918:5705). Desktop and tablet: one row, spread from the first
 * to the last column. Mobile: 3 per row, each badge in a 96 x 96 box.
 * By default the H2 is visually hidden (Eye Tracking design); with `showTitle` it shows in H4 size
 * between the hairline and the badges (BOT page "Our certifications", Figma 1111:2392 / 1115:2527).
 *
 * @param {object} props
 * @param {Array<{src: string, alt: string, width?: number, height?: number}>} [props.items] 3 to 6 badges
 * @param {string} [props.title="Certificates"] H2 text; about 30 characters when shown, no period
 * @param {boolean} [props.showTitle=false] show the H2 (H4 size); false keeps it for screen readers only
 * @param {boolean} [props.divider=true] hairline above the badges; after a white section the block
 *   then joins it without extra top padding
 * @param {string} [props.className=""]
 */
export const certificates = ({
  items = CERTIFICATES,
  title = "Certificates",
  showTitle = false,
  divider = true,
  className = "",
} = {}) => {
  const id = `dac-certificates-title-${++uid}`;
  return (
    `<section class="${cx("dac-section", "dac-certificates", divider && "dac-certificates--divider", showTitle && "dac-certificates--titled", className)}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    (divider ? dividerAtom({ kind: "line", className: "dac-certificates__divider" }) : "") +
    `<h2 class="${showTitle ? "dac-certificates__title" : "dac-visually-hidden"}" id="${id}">${showTitle ? nbsp(title) : title}</h2>` +
    `<ul class="dac-certificates__list" data-reveal>${items.map(certificateBadge).join("")}</ul>` +
    `</div></div></section>`
  );
};
