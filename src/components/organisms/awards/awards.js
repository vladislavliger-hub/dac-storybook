import { divider as dividerAtom } from "../../atoms/divider/divider.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";
import "./awards.css";

/** Awards of the Eye Tracking page, in the Figma order. Logos are the raster files from Figma. */
export const AWARDS = [
  {
    logo: "awards/deloitte.png",
    width: 200,
    height: 43,
    title: "Deloitte Fast 50 Central Europe 2023",
    issuer: "Deloitte Fast 50",
  },
  {
    logo: "awards/forbes.png",
    width: 200,
    height: 54,
    title: "Forbes Technology Council Official Member",
    issuer: "Forbes",
  },
  {
    logo: "awards/financial-times.png",
    width: 200,
    height: 62,
    title: "1000 Europe’s Fastest Growing Companies 2023 &amp; 2024",
    issuer: "Financial Times",
  },
  {
    logo: "awards/pwc.png",
    width: 204,
    height: 155,
    title: "Polish Company International Champion 2020",
    issuer: "PwC",
  },
  {
    logo: "awards/mit-sloan-management-review.png",
    width: 240,
    height: 68,
    title: "Master of Innovative Transformation 2021",
    issuer: "MIT Sloan Review",
  },
];

let uid = 0;

/**
 * One award: issuer logo (36 px high), award name (H3 in bold body size) and issuer caption.
 * The logo is decorative (alt="") because the caption names the issuer.
 * @param {{logo: string, width?: number, height?: number, title: string, issuer: string}} award
 */
export const awardItem = ({ logo, width, height, title, issuer }) =>
  `<li class="dac-awards__item">` +
  `<img class="dac-awards__logo" src="${asset(logo)}" alt=""` +
  (width ? ` width="${width}" height="${height}"` : "") +
  ` loading="lazy" decoding="async">` +
  `<h3 class="dac-awards__title">${nbsp(title)}</h3>` +
  `<p class="dac-awards__issuer">${issuer}</p>` +
  `</li>`;

/**
 * Awards: issuer logos with the award name and issuer under a hairline
 * (Figma desktop 918:5332, mobile 918:5752). Desktop: 5 in a row; tablet and mobile: 2 per row.
 * The section has no visible heading in the design, so the H2 is visually hidden.
 *
 * @param {object} props
 * @param {Array<{logo: string, width?: number, height?: number, title: string, issuer: string}>} [props.items] up to 5 awards
 * @param {string} [props.title="Awards"] H2 for screen readers (visually hidden)
 * @param {boolean} [props.divider=true] hairline above the awards on tablet and desktop; after a white
 *   section the block then joins it without extra top padding. Mobile has no hairline (Figma).
 * @param {string} [props.className=""]
 */
export const awards = ({ items = AWARDS, title = "Awards", divider = true, className = "" } = {}) => {
  const id = `dac-awards-title-${++uid}`;
  return (
    `<section class="${cx("dac-section", "dac-awards", divider && "dac-awards--divider", className)}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    (divider ? dividerAtom({ kind: "line", className: "dac-awards__divider" }) : "") +
    `<h2 class="dac-visually-hidden" id="${id}">${title}</h2>` +
    `<ul class="dac-awards__list" data-reveal>${items.map(awardItem).join("")}</ul>` +
    `</div></div></section>`
  );
};
