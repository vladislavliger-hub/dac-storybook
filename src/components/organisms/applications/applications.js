import "./applications.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon as lucide } from "../../../utils/icon.js";
import { cx, nbsp } from "../../../utils/html.js";

/**
 * Default tiles: the Eye Tracking page (Figma 918:5225). The Figma icons are custom line icons;
 * these are the closest Lucide icons: heart-pulse, graduation-cap, shopping-cart, shield-check.
 */
export const APPLICATION_ITEMS = [
  {
    icon: "heart-pulse",
    title: "Healthcare and Diagnostics",
    text: "Track eye position and eye movement for patient monitoring, cognitive assessment, and disease detection.",
  },
  {
    icon: "graduation-cap",
    title: "Training and e-Learning",
    text: "Keep an eye on student and employee engagement and create an immersive experience.",
  },
  {
    icon: "shopping-cart",
    title: "Retail and eCommerce",
    text: "Build a real-time gaze tracking for in-store and online shopper behavior and customer experience.",
  },
  {
    icon: "shield-check",
    title: "Security and safety",
    text: "Design eye tracking and facial recognition systems that detect substance abuse or inspect driver’s focus and gaze behavior.",
  },
];

/**
 * One tile: a 32 px Lucide icon with the gradient stroke, an H3 (H5 size) and a short text.
 * Not interactive.
 *
 * @param {object} props
 * @param {string} [props.icon=""] Lucide name (Foundations / Icons); empty hides the icon
 * @param {string} props.title 2 lines max
 * @param {string} props.text about 220 characters
 * @param {boolean} [props.showIcon=true]
 */
export const applicationTile = ({ icon = "", title, text, showIcon = true }) =>
  `<li class="dac-applications__tile" data-reveal>` +
  (showIcon && icon ? `<span class="dac-applications__icon">${lucide(icon, { size: 32, gradient: true })}</span>` : "") +
  `<h3 class="dac-applications__title">${nbsp(title)}</h3>` +
  `<p class="dac-applications__text">${text}</p>` +
  `</li>`;

/**
 * Applications: split section heading with a lead (columns 1 to 4) and a 2 x 2 grid of
 * white tiles on the sunken ground (columns 5 to 12). Figma 918:5225 (desktop), 918:5660 (mobile).
 *
 * @param {object} props
 * @param {string} [props.title="See a Variety of Applications for Gaze Estimation"] max 3 lines in the split column, no period
 * @param {string} [props.highlight=""] optional gradient phrase in the title (1 to 3 words)
 * @param {string} [props.lead] about 160 characters; empty hides it
 * @param {Array<{icon: string, title: string, text: string}>} [props.items] 2, 4 or 6 tiles
 * @param {boolean} [props.showIcons=true]
 * @param {"sunken"|"default"} [props.ground="sunken"] tiles are white, so the default ground is sunken;
 *   on a white ground the tiles get a hairline outline
 * @param {string} [props.id="applications-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const applications = ({
  title = "See a Variety of Applications for Gaze Estimation",
  highlight = "",
  lead = "A custom solution means that you can use a remote real-time eye tracking tool in various contexts. Take a look at some of the solutions.",
  items = APPLICATION_ITEMS,
  showIcons = true,
  ground = "sunken",
  id = "applications-title",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    ground === "sunken" ? "dac-section--sunken" : "dac-applications--outlined",
    "dac-applications",
    className,
  )}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, highlight, lead, layout: "split", id }) +
  `<ul class="dac-applications__tiles">` +
  items.map((item) => applicationTile({ ...item, showIcon: showIcons })).join("") +
  `</ul>` +
  `</div></div></section>`;
