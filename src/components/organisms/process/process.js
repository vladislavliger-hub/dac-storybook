import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon } from "../../../utils/icon.js";
import { asset } from "../../../utils/asset.js";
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

const illustration = (file, alt) => ({ src: asset(`process/${file}`), alt });

/**
 * Steps of the IT Audit page (Figma 981:1062 desktop, 986:963 mobile), with the illustrations,
 * the sub-items of step 2 and the lists of steps 3 and 4. Typos of the live site are fixed as
 * noted in Figma ("Strategic Report", "components").
 */
export const PROCESS_STEPS_IT = [
  {
    icon: "target",
    title: "Discovery and scoping",
    image: illustration("it-audit-discovery-and-scoping.png", "Illustration: documents with charts under a magnifying glass and a pen"),
    text: [
      "A senior DevOps engineer meets with your team to understand your tech stack, security setup, and biggest headaches.",
      "Based on that, they flag the main risk areas and point out which ones should be a priority during the IT audit.",
    ],
  },
  {
    icon: "database",
    title: "Analysis and evaluation",
    text: ["We identify key technical and business areas for improvement."],
    items: [
      {
        image: illustration("it-audit-architecture-review.png", "Illustration: a laptop, a database, servers and a phone linked by dashed lines"),
        title: "Architecture Review",
        text: "The DevOps expert will check whether you’re using the right technologies for the right problems. They will also look at how individual components of your architecture interact.",
      },
      {
        image: illustration("it-audit-security-assessment.png", "Illustration: a stack of servers locked with a padlock"),
        title: "Security Assessment",
        text: "Based on the system blueprint, our engineer will evaluate whether key components (like databases or message queues) are properly secured. This will allow us to flag risky configurations such as publicly exposed services, weak access controls, or insecure inter-service communication.",
      },
      {
        image: illustration("it-audit-backup-integrity-check.png", "Illustration: a cloud window linked to a database"),
        title: "Backup Integrity Check",
        text: "We will audit whether you have correctly functioning data backups and whether they are readily restorable in case of failure or data loss. They will also test your recovery scenario to check if all data can be restored easily.",
      },
      {
        image: illustration("it-audit-deployment-speed-review.png", "Illustration: a laptop with code next to a speedometer"),
        title: "Deployment Speed Review",
        text: "Based on a CI/CD audit, you will gain insights into whether your current software delivery pipeline and potential manual deployments are slowing you down.",
      },
      {
        image: illustration("it-audit-base-monitoring.png", "Illustration: a cloud window linked to a folder with a chart"),
        title: "Base Monitoring",
        text: "We will set up base monitoring using the Grafana Stack to make sure you identify any risks as soon as they emerge.",
      },
    ],
  },
  {
    icon: "chart-column",
    title: "Strategic Report",
    image: illustration("it-audit-strategic-report.png", "Illustration: a laptop showing a web application dashboard"),
    text: ["We deliver a prioritized, business-oriented audit report. No fluff, only actionable steps."],
    listTitle: "What’s included:",
    list: [
      "System architecture overview: components, technologies, key dependencies",
      "Infrastructure: status any risks, inefficiencies, misconfigurations identified",
      "Security analysis: any vulnerabilities identified, overview of recovery and backup systems efficiency",
      "System performance and availability",
      "Risks and problems: with prioritization and impact assessment",
      "Overall system health assessment",
      "Corrective actions recommendations",
    ],
  },
  {
    icon: "rocket",
    title: "Personalized Action Plan",
    text: [
      "Your assigned DevOps expert will walk you through the audit report to guarantee you understand what was identified and what to do next.",
      "You can also enjoy open Q&amp;A to address any uncertainties or technical clarification needs.",
    ],
    listTitle: "You choose the next step:",
    list: ["Use the insights internally", "Partner with us for full implementation", "Or bring in a vendor of your choice"],
  },
];

/** Props of the IT Audit process section (Figma 981:1062 / 986:963). */
export const PROCESS_IT = {
  title: "Our Proven IT Audit Process",
  subtitle: "",
  text: "",
  steps: PROCESS_STEPS_IT,
  layout: "wide",
  padNumbers: false,
};

export const PROCESS_GROUNDS = ["sunken", "light"];
export const PROCESS_LAYOUTS = ["split", "wide"];

let uid = 0;

const asList = (value) => (Array.isArray(value) ? value : [value]).filter(Boolean);

const figure = (image, className) =>
  image && image.src
    ? `<figure class="${className}"><img src="${image.src}" alt="${image.alt || ""}" width="376" height="282" loading="lazy" decoding="async"></figure>`
    : "";

/**
 * One sub-item of a step body: illustration, H4 (H5 size) and text (IT Audit, step 2).
 * @param {object} item
 * @param {{src: string, alt: string}} [item.image] illustration, 4:3, shown 188 x 141 on desktop
 * @param {string} item.title 1 line
 * @param {string} item.text about 300 characters
 */
export const processItem = ({ image, title, text }) =>
  `<li class="dac-process__item">` +
  figure(image, "dac-process__item-image") +
  `<div class="dac-process__item-copy">` +
  `<h4 class="dac-process__item-title dac-h5">${nbsp(title)}</h4>` +
  (text ? `<p class="dac-process__text">${text}</p>` : "") +
  `</div>` +
  `</li>`;

/**
 * One step card: icon, step label, title (H3 in H5 size), an optional illustration under the
 * title, and the body: paragraphs, an optional bold list title with a bullet list, and optional
 * sub-items with their own illustrations.
 * @param {object} step
 * @param {string} [step.icon] Lucide name; empty hides the icon
 * @param {string} step.title card title, 2 lines max
 * @param {string|string[]} step.text one paragraph or several, about 220 characters each
 * @param {string} [step.label] e.g. "Step 01"; empty hides the label
 * @param {{src: string, alt: string}} [step.image] illustration under the title (4:3)
 * @param {string} [step.listTitle] bold line above the list ("What’s included:")
 * @param {string[]} [step.list] bullet points, one line each where possible
 * @param {Array<{image?: object, title: string, text: string}>} [step.items] sub-items (see processItem)
 */
export const processStep = ({ icon: iconName = "", title, text, label = "", image, listTitle = "", list = [], items = [] }) =>
  `<li class="dac-process__step" data-reveal>` +
  `<div class="dac-process__head">` +
  (iconName ? `<span class="dac-process__icon">${icon(iconName, { size: 24 })}</span>` : "") +
  (label ? `<p class="dac-process__label dac-label">${label}</p>` : "") +
  `<h3 class="dac-process__title dac-h5">${nbsp(title)}</h3>` +
  figure(image, "dac-process__illustration") +
  `</div>` +
  `<div class="dac-process__body">` +
  asList(text)
    .map((paragraph) => `<p class="dac-process__text">${paragraph}</p>`)
    .join("") +
  (listTitle ? `<p class="dac-process__list-title">${listTitle}</p>` : "") +
  (list && list.length
    ? `<ul class="dac-process__list">${list.map((point) => `<li>${point}</li>`).join("")}</ul>`
    : "") +
  (items && items.length ? `<ul class="dac-process__items">${items.map(processItem).join("")}</ul>` : "") +
  `</div>` +
  `</li>`;

/**
 * Process (named processSteps, not process, to avoid shadowing the Node global): the delivery steps
 * of a service (Figma desktop 918:5286, mobile 918:5715; wide layout: IT Audit 981:1062, 986:963).
 * split (Eye Tracking): title, subtitle and intro in columns 1 to 4, step cards in columns 5 to 12
 * (in a card the head takes 3 columns, the text 5). Tablet: intro above, cards keep the head and
 * text side by side. Mobile: everything stacked.
 * wide (IT Audit): title above (columns 1 to 8), cards across 12 columns; in a card the head with
 * the illustration takes 4 columns and the body 8, sub-items show their illustration in the first
 * 2 body columns. Tablet: head above the body, sub-items keep the illustration beside the text.
 * Mobile: everything stacked.
 *
 * @param {object} props
 * @param {string} [props.title="From Concept to Solution"] H2, no period at the end
 * @param {string} [props.highlight=""] one key phrase of the title in the gradient (max one per screen)
 * @param {string} [props.subtitle] P big line under the title; empty hides it
 * @param {string} [props.text] intro paragraph; empty hides it
 * @param {Array<object>} [props.steps] 3 to 6 steps (see processStep)
 * @param {"split"|"wide"} [props.layout="split"] split (Eye Tracking) or wide cards for rich step content (IT Audit)
 * @param {boolean} [props.numbered=true] show the step labels (Figma has them)
 * @param {string} [props.stepLabel="Step"] word before the number
 * @param {boolean} [props.padNumbers=true] "Step 01" (Eye Tracking) or "Step 1" (IT Audit)
 * @param {"sunken"|"light"} [props.ground="sunken"] sunken ground with white cards (Figma) or white ground with sunken cards
 * @param {string} [props.className=""]
 */
export const processSteps = ({
  title = "From Concept to Solution",
  highlight = "",
  subtitle = "DAC.digital’s Approach to Building an AI Eye Tracking Software",
  text = "DAC.digital follows a proven AI development methodology that takes projects from initial concept to full deployment, so you can achieve both technical rigor and user-centered design.",
  steps = PROCESS_STEPS,
  layout = "split",
  numbered = true,
  stepLabel = "Step",
  padNumbers = true,
  ground = "sunken",
  className = "",
} = {}) => {
  const id = `dac-process-title-${++uid}`;
  const wide = layout === "wide";
  const items = steps
    .map((step, index) => {
      const number = padNumbers ? String(index + 1).padStart(2, "0") : String(index + 1);
      return processStep({ ...step, label: numbered ? `${stepLabel} ${number}` : "" });
    })
    .join("");
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" ? "dac-section--sunken" : "dac-process--light",
      "dac-process",
      wide && "dac-process--wide",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-process__intro" data-reveal>` +
    sectionHeading({ title, highlight, lead: "", layout: wide ? "stacked" : "split", id }) +
    (subtitle ? `<p class="dac-process__subtitle">${subtitle}</p>` : "") +
    (text ? `<p class="dac-process__lead">${text}</p>` : "") +
    `</div>` +
    `<ol class="dac-process__steps">${items}</ol>` +
    `</div></div></section>`
  );
};
