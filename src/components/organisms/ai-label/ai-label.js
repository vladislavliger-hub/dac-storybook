import "./ai-label.css";
import { icon } from "../../../utils/icon.js";
import { cx } from "../../../utils/html.js";

const TEXT = {
  generated: "AI generated",
  modified: "AI modified",
};

/**
 * AI image label, WORK IN PROGRESS (not in Figma). Marks images that were generated or edited
 * with AI (EU rules, mainly case studies). An overlay in the bottom-left corner of the image:
 * place it inside a positioned image frame, for example the hero's `image.overlay` slot.
 * Switch every label off or on in CSS with `--dac-ai-label-display` (none or inline-flex).
 *
 * @param {object} props
 * @param {"generated"|"modified"} [props.kind="generated"]
 * @param {string} [props.text] overrides the label text
 * @param {string} [props.className=""]
 */
export const aiLabel = ({ kind = "generated", text = "", className = "" } = {}) =>
  `<span class="${cx("dac-ai-label", `dac-ai-label--${kind === "modified" ? "modified" : "generated"}`, className)}">` +
  icon("sparkles", { size: 16 }) +
  `<span>${text || TEXT[kind] || TEXT.generated}</span></span>`;

/**
 * An image in a frame with the AI label on it (for images outside the hero).
 *
 * @param {object} props
 * @param {string} props.src
 * @param {string} props.alt
 * @param {"generated"|"modified"} [props.kind="generated"]
 * @param {string} [props.ratio="1200 / 680"] CSS aspect-ratio of the frame
 * @param {string} [props.className=""]
 */
export const aiLabelledImage = ({ src, alt = "", kind = "generated", ratio = "1200 / 680", className = "" } = {}) =>
  `<figure class="${cx("dac-ai-image", className)}" style="--_ratio: ${ratio}">` +
  `<img class="dac-ai-image__img" src="${src}" alt="${alt}" loading="lazy" decoding="async">` +
  aiLabel({ kind }) +
  `</figure>`;
