import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon } from "../../../utils/icon.js";
import { cx, nbsp } from "../../../utils/html.js";
import "./process.css";

/** Steps of the Eye Tracking page, in the Figma order. Icons are Lucide names. */
export const PROCESS_STEPS = [
  {
    icon: "target",
    title: "Define Project Goals and Planning",
    text: "Our experts will spend time with your team to truly understand your gaze estimation project needs and business goals, and establish clear usability, usability and scalability requirements.",
  },
  {
    icon: "flask-conical",
    title: "Technical Proof of Concept Development",
    text: "The second step is to develop a Proof of Concept (PoC) to validate key assumptions about the eye tracking solution architecture and technical feasibility before moving to full-scale development and extensive deep neural network training.",
  },
  {
    icon: "database",
    title: "Eye Tracking Data Collection",
    text: "To achieve high accuracy and reliability, we develop a customized data collection approach to collect high-quality, diverse training data suitable for your use case.",
  },
  {
    icon: "sliders-horizontal",
    title: "AI Model Optimization and Testing",
    text: "The next step is to build and train models to handle different environments and platforms to give you high accuracy in tracking gaze behavior and head position.",
  },
  {
    icon: "rocket",
    title: "Deployment and Scale",
    text: "We design your eye tracking software as a hardware-free solution that can be deployed at scale and deliver insights across multiple devices, such as mobile, desktop and tablet.",
  },
];

export const PROCESS_GROUNDS = ["sunken", "light"];

let uid = 0;

/**
 * One step card: icon, step label, title (H3 in H5 size) and description.
 * @param {object} step
 * @param {string} [step.icon] Lucide name; empty hides the icon
 * @param {string} step.title card title, 2 lines max
 * @param {string} step.text about 220 characters
 * @param {string} [step.label] e.g. "Step 01"; empty hides the label
 */
export const processStep = ({ icon: iconName = "", title, text, label = "" }) =>
  `<li class="dac-process__step" data-reveal>` +
  `<div class="dac-process__head">` +
  (iconName ? `<span class="dac-process__icon">${icon(iconName, { size: 24 })}</span>` : "") +
  (label ? `<p class="dac-process__label dac-label">${label}</p>` : "") +
  `<h3 class="dac-process__title dac-h5">${nbsp(title)}</h3>` +
  `</div>` +
  `<p class="dac-process__text">${text}</p>` +
  `</li>`;

/**
 * Process (named processSteps, not process, to avoid shadowing the Node global): the delivery steps of a service (Figma desktop 918:5286, mobile 918:5715).
 * Desktop: title, subtitle and intro in columns 1 to 4, step cards in columns 5 to 12
 * (in a card the head takes 3 columns, the text 5). Tablet: intro above, cards keep the
 * head and text side by side. Mobile: everything stacked.
 *
 * @param {object} props
 * @param {string} [props.title="From Concept to Solution"] H2, no period at the end
 * @param {string} [props.highlight=""] one key phrase of the title in the gradient (max one per screen)
 * @param {string} [props.subtitle] P big line under the title; empty hides it
 * @param {string} [props.text] intro paragraph; empty hides it
 * @param {Array<{icon?: string, title: string, text: string}>} [props.steps] 3 to 6 steps
 * @param {boolean} [props.numbered=true] show the "Step 01" labels (Figma has them)
 * @param {string} [props.stepLabel="Step"] word before the number
 * @param {"sunken"|"light"} [props.ground="sunken"] sunken ground with white cards (Figma) or white ground with sunken cards
 * @param {string} [props.className=""]
 */
export const processSteps = ({
  title = "From Concept to Solution",
  highlight = "",
  subtitle = "DAC.digital’s Approach to Building an AI Eye Tracking Software",
  text = "DAC.digital follows a proven AI development methodology that takes projects from initial concept to full deployment, so you can achieve both technical rigor and user-centered design.",
  steps = PROCESS_STEPS,
  numbered = true,
  stepLabel = "Step",
  ground = "sunken",
  className = "",
} = {}) => {
  const id = `dac-process-title-${++uid}`;
  const items = steps
    .map((step, index) =>
      processStep({ ...step, label: numbered ? `${stepLabel} ${String(index + 1).padStart(2, "0")}` : "" }),
    )
    .join("");
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" ? "dac-section--sunken" : "dac-process--light",
      "dac-process",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-process__intro" data-reveal>` +
    sectionHeading({ title, highlight, lead: "", layout: "split", id }) +
    (subtitle ? `<p class="dac-process__subtitle">${subtitle}</p>` : "") +
    (text ? `<p class="dac-process__lead">${text}</p>` : "") +
    `</div>` +
    `<ol class="dac-process__steps">${items}</ol>` +
    `</div></div></section>`
  );
};
