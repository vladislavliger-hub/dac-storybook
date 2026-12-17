import { button } from "../../atoms/button/button.js";
import { divider } from "../../atoms/divider/divider.js";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";
import "./workshop-cta.css";

export const WORKSHOP_CTA_MODES = ["dark", "light"];

let uid = 0;

/**
 * Workshop CTA: a panel with the gradient strip on top, an H2, a short text and one primary
 * button (Figma desktop 918:5323, mobile 918:5744).
 * Desktop and tablet: the panel sits inside the page grid on a white section; on desktop the text
 * takes columns 1 to 8 and the DAC ornament fills the bottom right corner.
 * Mobile: the panel runs edge to edge and is the section itself.
 *
 * @param {object} props
 * @param {string} [props.title="Wondering How to Start? Try Our AI Ideation Workshop"] H2, max 2 lines on desktop, no period at the end
 * @param {string} [props.highlight=""] one key phrase of the title in the gradient (max one per screen)
 * @param {string} [props.text] short text, about 220 characters
 * @param {string} [props.buttonLabel="Schedule your workshop"] about 25 characters, starts with a verb
 * @param {string} [props.buttonHref="#"]
 * @param {"dark"|"light"} [props.mode="dark"] dark panel (Figma) or sunken light panel (derived, for pages
 *   where a dark block is already next to it)
 * @param {boolean} [props.ornament=true] DAC ornament in the corner (desktop, dark mode only)
 * @param {string} [props.className=""]
 */
export const workshopCta = ({
  title = "Wondering How to Start? Try Our AI Ideation Workshop",
  highlight = "",
  text = "One day of workshop with out experts will help you build a clear roadmap for introducing AI to your plant production. Learn more and book your AI Potential Discovery Workshop.",
  buttonLabel = "Schedule your workshop",
  buttonHref = "#",
  mode = "dark",
  ornament = true,
  className = "",
} = {}) => {
  const id = `dac-workshop-cta-title-${++uid}`;
  const dark = mode !== "light";
  return (
    `<section class="${cx("dac-section", "dac-workshop-cta", !dark && "dac-workshop-cta--light", className)}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="${cx("dac-workshop-cta__panel", dark && "dac-theme-dark")}" data-reveal>` +
    divider({ kind: "gradient-strip", className: "dac-workshop-cta__strip" }) +
    `<div class="dac-workshop-cta__content">` +
    sectionHeading({ title, highlight, lead: text, mode: dark ? "dark" : "light", layout: "stacked", id }) +
    `<div class="dac-workshop-cta__action">` +
    button({ label: buttonLabel, href: buttonHref, kind: "primary", mode: dark ? "dark" : "light" }) +
    `</div>` +
    `</div>` +
    (ornament && dark
      ? `<img class="dac-workshop-cta__ornament" src="${asset("workshop-cta/ornament.svg")}" alt="" width="420" height="420" aria-hidden="true">`
      : "") +
    `</div>` +
    `</div></div></section>`
  );
};
