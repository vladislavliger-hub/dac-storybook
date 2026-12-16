import "./case-study.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";

/** Default image: the Eye Tracking page case study (Figma 918:5223), 640 x 355, shown at its natural ratio. */
export const CASE_STUDY_IMAGE = {
  src: asset("case-study/eye-tracker-mobile-research.jpg"),
  alt: "Gaze estimation demo: webcam view of a face next to a phone screen with the estimated point of gaze",
  width: 640,
  height: 355,
};

export const CASE_STUDY_TEXT = [
  "For our partner Eye Square GmbH, we developed an AI screen-based gaze estimation system for in-context market research. Traditional lab-based methods require specialized eye gaze devices. Our AI solution, however, enabled remote gaze estimation using standard mobile phones and webcams to do consumer behavior analysis in the real-world and at scale.",
  "We integrated machine learning models that were trained on diverse datasets to improve accuracy under varying lighting conditions, head movements, and device types. This approach increased the scalability and accessibility of eye-tracking research and helped acquire deeper insights into user attention and engagement in natural environments.",
];

/**
 * Case study highlight: a panel with an eyebrow, an H2, one or two paragraphs and ONE primary
 * button, next to a photo at its natural ratio. Dark by default, with the gradient strip on top.
 * Figma 918:5213 (desktop), 918:5648 (mobile).
 *
 * @param {object} props
 * @param {string} [props.eyebrow="Case Study"] about 32 characters; empty hides it
 * @param {string} [props.title="AI Eye Tracker for Mobile Market Research"] max 2 lines, no period
 * @param {string} [props.highlight=""] optional gradient phrase in the title (1 to 3 words)
 * @param {string[]} [props.paragraphs] 1 or 2 paragraphs, about 360 characters each
 * @param {{label: string, href: string}} [props.cta] the only button of the block (primary)
 * @param {{src: string, alt: string, width: number, height: number}} [props.image] any ratio; it is not cropped
 * @param {boolean} [props.showImage=true]
 * @param {"dark"|"light"} [props.mode="dark"] dark panel (ink ground, strip) or light (sunken ground)
 * @param {string} [props.id="case-study-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const caseStudy = ({
  eyebrow = "Case Study",
  title = "AI Eye Tracker for Mobile Market Research",
  highlight = "",
  paragraphs = CASE_STUDY_TEXT,
  cta = { label: "Read the full case study", href: "#" },
  image = CASE_STUDY_IMAGE,
  showImage = true,
  mode = "dark",
  id = "case-study-title",
  className = "",
} = {}) => {
  const dark = mode === "dark";
  const hasImage = showImage && image && image.src;
  return (
    `<section class="${cx(
      "dac-section",
      dark ? "dac-section--dark dac-section--strip" : "dac-section--sunken",
      "dac-case-study",
      dark && "dac-case-study--dark",
      !hasImage && "dac-case-study--no-image",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-case-study__text" data-reveal>` +
    sectionHeading({ eyebrow, title, highlight, lead: "", mode, id, className: "dac-case-study__heading" }) +
    (paragraphs.length
      ? `<div class="dac-case-study__body">${paragraphs.map((text) => `<p>${text}</p>`).join("")}</div>`
      : "") +
    (cta && cta.label
      ? `<div class="dac-case-study__actions">${button({ label: cta.label, href: cta.href, kind: "primary", mode })}</div>`
      : "") +
    `</div>` +
    (hasImage
      ? `<figure class="dac-case-study__media" data-reveal>` +
        `<img class="dac-case-study__image" src="${image.src}" alt="${image.alt || ""}"` +
        (image.width ? ` width="${image.width}" height="${image.height}"` : "") +
        ` loading="lazy" decoding="async">` +
        `</figure>`
      : "") +
    `</div></div></section>`
  );
};
