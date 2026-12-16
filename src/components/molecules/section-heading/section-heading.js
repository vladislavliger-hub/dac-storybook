import "./section-heading.css";
import { eyebrow as eyebrowAtom } from "../../atoms/eyebrow/eyebrow.js";
import { cx, highlight as highlightPhrase, nbsp } from "../../../utils/html.js";

/**
 * Section heading: optional eyebrow, H2 title with an optional gradient highlight, optional lead.
 * Place it as a direct child of .dac-grid:
 * - stacked: above the content, up to 8 columns on desktop.
 * - split: columns 1 to 4 on desktop with the content from column 5 (Figma Benefits 918:5168,
 *   Applications 918:5225); above the content on tablet and mobile.
 *
 * @param {object} props
 * @param {string} [props.eyebrow=""] eyebrow text; empty hides it
 * @param {string} [props.title="See a Variety of Applications for Gaze Estimation"] no period at the end
 * @param {string} [props.highlight=""] one key phrase (1 to 3 words) of the title in the gradient; max one per screen
 * @param {string} [props.lead] short intro paragraph; empty hides it
 * @param {"light"|"dark"} [props.mode="light"]
 * @param {"stacked"|"split"} [props.layout="stacked"]
 * @param {2|3} [props.level=2] heading level (section titles are H2)
 * @param {string} [props.id=""] id on the heading, for aria-labelledby on the section
 * @param {string} [props.className=""]
 */
export const sectionHeading = ({
  eyebrow = "",
  title = "See a Variety of Applications for Gaze Estimation",
  highlight = "",
  lead = "A custom solution means that you can use a remote real-time eye tracking tool in various contexts. Take a look at some of the solutions.",
  mode = "light",
  layout = "stacked",
  level = 2,
  id = "",
  className = "",
} = {}) =>
  `<header class="${cx(
    "dac-section-heading",
    `dac-section-heading--${layout}`,
    mode === "dark" && "dac-section-heading--dark",
    className,
  )}">` +
  (eyebrow ? eyebrowAtom({ text: eyebrow, mode, className: "dac-section-heading__eyebrow" }) : "") +
  `<h${level} class="dac-section-heading__title dac-h2"${id ? ` id="${id}"` : ""}>${nbsp(highlightPhrase(title, highlight))}</h${level}>` +
  (lead ? `<p class="dac-section-heading__lead">${lead}</p>` : "") +
  `</header>`;
