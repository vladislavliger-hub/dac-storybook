import "./vetting.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { cx, nbsp } from "../../../utils/html.js";

/** Six vetting steps of the BOT page (Figma 1125:3431). The last one is the client's step. */
export const VETTING_STEPS = [
  "We calibrate the role and salary band with you.",
  "We source from our network, our database, direct search and universities.",
  "HR screens each candidate to rule out fake profiles.",
  "Senior engineers run a hands-on technical check.",
  "We run ID and background checks to the ISO 27001 standard.",
  "You interview only the shortlist, and you decide.",
];

/** Timing milestones (Figma 1125:3459). */
export const VETTING_MILESTONES = [
  { when: "About two weeks", what: "First verified CVs" },
  { when: "Three to five weeks", what: "Signed offers" },
  { when: "One to three months", what: "First starters" },
];

/** Timing column of the row under the steps. */
export const VETTING_TIMING = {
  title: "Expect first starters in one to three months",
  milestones: VETTING_MILESTONES,
  note: "Polish notice periods apply. Times from 2026 engagements.",
};

/** AI setup note of the row under the steps. */
export const VETTING_NOTE = {
  title: "Keep the AI setup we build for your product",
  text: "Your team is AI-native from day one. DAC is a Claude partner with 40+ Claude certifications. The AI setup we build for your product transfers with the team. That means agents, prompts, test sets and connectors to your data. It is your work product. DAC’s own tools stay licensed to you.",
};

let uid = 0;

/**
 * Vetting: how candidates are checked and how long hiring takes (Figma desktop 1125:3431, mobile 1125:3485).
 * H2 with a gradient phrase and a lead; six numbered step tiles (an ordered list) where the last step,
 * the client's own, is ink with white bold text; under a line, the timing column (H3 in H4 size,
 * three milestones on a track, a caption) and the AI setup note (H3 in H4 size, paragraph).
 * - Desktop: steps 3 per row (4 columns each); timing and AI note side by side (6 columns each),
 *   milestones in a row on a horizontal track.
 * - Tablet: steps 2 per row; timing and AI note stacked, milestones still in a row.
 * - Mobile: steps stacked; milestones as a vertical timeline.
 *
 * @param {object} props
 * @param {string} [props.title="Interview only candidates who passed a hands‑on check"] H2 (U+2011 non-breaking hyphen in "hands‑on", as Figma)
 * @param {string} [props.highlight="hands‑on check"] one phrase of the title in the gradient
 * @param {string} [props.lead="Every candidate goes through six steps:"] P big; empty hides it
 * @param {string[]} [props.steps=VETTING_STEPS] 3 to 6 steps, about 80 characters each; the last one is emphasised
 * @param {string} [props.stepLabel="Step"] label before the number
 * @param {{title: string, milestones: Array<{when: string, what: string}>, note?: string}|null} [props.timing=VETTING_TIMING] null hides it
 * @param {{title: string, text: string}|null} [props.note=VETTING_NOTE] null hides it
 * @param {"light"|"sunken"} [props.ground="light"]
 * @param {string} [props.id] id of the H2; generated when empty
 * @param {string} [props.className=""]
 */
export const vetting = ({
  title = "Interview only candidates who passed a hands‑on check",
  highlight = "hands‑on check",
  lead = "Every candidate goes through six steps:",
  steps = VETTING_STEPS,
  stepLabel = "Step",
  timing = VETTING_TIMING,
  note = VETTING_NOTE,
  ground = "light",
  id = "",
  className = "",
} = {}) => {
  const titleId = id || `dac-vetting-title-${++uid}`;
  const timingHtml = timing
    ? `<div class="dac-vetting__timing" data-reveal>` +
      `<h3 class="dac-vetting__subtitle">${nbsp(timing.title)}</h3>` +
      `<ol class="dac-vetting__milestones" role="list">` +
      timing.milestones
        .map(
          (milestone) =>
            `<li class="dac-vetting__milestone">` +
            `<span class="dac-vetting__track" aria-hidden="true"><span class="dac-vetting__dot"></span></span>` +
            `<span class="dac-vetting__copy">` +
            `<span class="dac-vetting__when">${milestone.when}</span>` +
            `<span class="dac-vetting__what">${milestone.what}</span>` +
            `</span></li>`,
        )
        .join("") +
      `</ol>` +
      (timing.note ? `<p class="dac-vetting__caption">${timing.note}</p>` : "") +
      `</div>`
    : "";
  const noteHtml = note
    ? `<div class="dac-vetting__note" data-reveal>` +
      `<h3 class="dac-vetting__subtitle">${nbsp(note.title)}</h3>` +
      `<p class="dac-vetting__text">${note.text}</p>` +
      `</div>`
    : "";
  return (
    `<section class="${cx("dac-section", ground === "sunken" && "dac-section--sunken", "dac-vetting", className)}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead, id: titleId, className: "dac-vetting__heading" }) +
    `<ol class="dac-vetting__steps" role="list">` +
    steps
      .map(
        (step, index) =>
          `<li class="${cx("dac-vetting__step", index === steps.length - 1 && "dac-vetting__step--final")}" data-reveal>` +
          `<span class="dac-vetting__label">${stepLabel} ${index + 1}</span>` +
          `<p class="dac-vetting__step-text">${step}</p>` +
          `</li>`,
      )
      .join("") +
    `</ol>` +
    (timingHtml || noteHtml ? `<div class="dac-vetting__more">${timingHtml}${noteHtml}</div>` : "") +
    `</div></div></section>`
  );
};
