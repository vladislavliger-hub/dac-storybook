import "./intro.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { cx } from "../../../utils/html.js";

export const INTRO_MODES = ["light", "sunken", "dark"];

/**
 * Intro: the problem and the answer right under the hero (Figma desktop 918:5121, mobile 918:5568).
 * Desktop: H2 in columns 1 to 4; challenge (columns 5 to 8), solution (columns 9 to 12) and a
 * closing statement (columns 5 to 12). Tablet: heading above, two text columns. Mobile: stacked.
 *
 * @param {object} props
 * @param {string} [props.title] H2, max 2 to 3 lines in the 4-column slot, no period at the end
 * @param {string[]} [props.challenge] paragraphs of the left text column; HTML allowed (<strong> for key phrases)
 * @param {string[]} [props.solution] paragraphs of the right text column; HTML allowed
 * @param {string} [props.statement] closing line in H4 size; empty hides it
 * @param {"light"|"sunken"|"dark"} [props.mode="light"] ground of the section
 * @param {string} [props.className=""]
 */
export const intro = ({
  title = "AI Eye Tracking on a Mobile Phone. No Hardware Required!",
  challenge = [
    "Many organizations using or planning to use <strong>eye tracking face limitations</strong> that restrict them to use this innovative technology to its full potential.",
    "The limitations include <strong>measurement errors</strong> between lab and natural environments forced by a need for a dedicated eye tracking hardware, or <strong>high maintenance and scaling costs</strong> due to reliance on specialized lab and eye gaze tracking equipment that adds cost and does not allow for flexibility and mobility of the measurement tools.",
  ],
  solution = [
    "All these problems are solved by our approach to eye tracking powered by machine learning. We are able to achieve market-standard accuracy without the need for dedicated hardware, just using a smartphone or laptop camera as an input device.",
  ],
  statement = "How about instead of building a lab and buying sophisticated equipment, just send your user a link to their phone",
  mode = "light",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    "dac-intro",
    mode === "sunken" && "dac-section--sunken",
    mode === "dark" && "dac-section--dark",
    className,
  )}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({
    title,
    lead: "",
    layout: "split",
    mode: mode === "dark" ? "dark" : "light",
    className: "dac-intro__heading",
  }) +
  `<div class="dac-intro__content" data-reveal>` +
  introColumn(challenge, "challenge") +
  introColumn(solution, "solution") +
  (statement ? `<p class="dac-intro__statement">${statement}</p>` : "") +
  `</div>` +
  `</div></div></section>`;

/**
 * One text column of the intro.
 * @param {string[]|string} paragraphs
 * @param {"challenge"|"solution"} [modifier]
 */
export const introColumn = (paragraphs = [], modifier = "") => {
  const list = (Array.isArray(paragraphs) ? paragraphs : [paragraphs]).filter(Boolean);
  if (!list.length) return "";
  return (
    `<div class="${cx("dac-intro__column", modifier && `dac-intro__column--${modifier}`)}">` +
    list.map((text) => `<p class="dac-intro__text">${text}</p>`).join("") +
    `</div>`
  );
};
