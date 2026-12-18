import "./trusted-by-split.css";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

// Logo box in Figma (desktop): 152 x 72, the same as Trusted by. Sizes are [width, height] in Figma
// pixels inside that box, so each logo keeps the optical size the designer gave it.
const BOX_W = 152;
const BOX_H = 72;

/** Client logos of the IT Audit page in the Figma order (983:1037). Infineon is new on this page. */
export const TRUSTED_BY_SPLIT_LOGOS = [
  { name: "Thales", src: "trusted-by/thales.png", size: [106, 13] },
  { name: "Philips", src: "trusted-by/philips.jpg", size: [50, 50] },
  { name: "Bosch", src: "trusted-by/bosch.png", size: [88, 19] },
  { name: "BMW", src: "trusted-by/bmw.png", size: [38, 38] },
  { name: "CISC", src: "trusted-by/cisc.png", size: [74, 28] },
  { name: "Nokia", src: "trusted-by/nokia.jpg", size: [119, 54] },
  { name: "Volvo", src: "trusted-by/volvo.png", size: [38, 38] },
  { name: "Denso", src: "trusted-by/denso.jpg", size: [76, 76] },
  { name: "Infineon", src: "trusted-by/infineon.png", size: [69, 30] },
];

const percent = (value, total) => `${Math.round((value / total) * 1000) / 10}%`;

let uid = 0;

/**
 * Trusted by · split: a heading with a lead on the left and the client logos on the right
 * (Figma IT Audit 983:1037 desktop, 986:1077 mobile). The logo boxes follow the Trusted by rules:
 * equal fixed boxes (no outline, no fill), each logo at its own optical size, in color.
 * Desktop: heading and lead in columns 1 to 4, logos 5 per row in columns 5 to 12, vertically centred.
 * Tablet: heading above, logos 5 per row. Mobile: logos 3 per row.
 * White ground only: some logo files are JPEGs with a white background.
 * Use Trusted by (hairline and one-line title) right under the intro; use this one when the logos need a lead.
 *
 * @param {object} props
 * @param {string} [props.title] H2 in H3 size, 3 lines in columns 1 to 4, no period
 * @param {string} [props.text] P lead, about 160 characters; empty hides it
 * @param {Array<{name: string, src: string, size?: [number, number]}>} [props.logos]
 *   `name` is the alt text; `src` is a path for asset(); `size` is [width, height] in Figma pixels in the 152 x 72 box
 * @param {"color"|"grayscale"} [props.tone="color"] logos as supplied (Figma) or in grayscale
 * @param {string} [props.className=""]
 */
export const trustedBySplit = ({
  title = "Companies Across the World Have Already Trusted Our Team’s Expertise",
  text = "Organizations worldwide trust us to identify opportunities, support optimization investments, and provide IT audits tailored to each business’s needs.",
  logos = TRUSTED_BY_SPLIT_LOGOS,
  tone = "color",
  className = "",
} = {}) => {
  const id = `dac-trusted-by-split-title-${++uid}`;
  return (
    `<section class="${cx(
      "dac-section",
      "dac-trusted-by-split",
      tone === "grayscale" && "dac-trusted-by-split--grayscale",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<header class="dac-trusted-by-split__heading" data-reveal>` +
    `<h2 class="dac-trusted-by-split__title dac-h3" id="${id}">${nbsp(title)}</h2>` +
    (text ? `<p class="dac-trusted-by-split__text">${text}</p>` : "") +
    `</header>` +
    `<ul class="dac-trusted-by-split__logos" data-reveal>` +
    logos
      .map(
        ({ name, src, size = [80, 32] }) =>
          `<li class="dac-trusted-by-split__logo" style="--logo-w: ${percent(size[0], BOX_W)}; --logo-h: ${percent(size[1], BOX_H)}">` +
          `<img class="dac-trusted-by-split__image" src="${asset(src)}" alt="${name}" loading="lazy" decoding="async">` +
          `</li>`,
      )
      .join("") +
    `</ul>` +
    `</div></div></section>`
  );
};
