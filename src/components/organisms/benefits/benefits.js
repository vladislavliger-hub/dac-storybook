import "./benefits.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon as lucide } from "../../../utils/icon.js";
import { cx, nbsp } from "../../../utils/html.js";

export const BENEFITS_LAYOUTS = ["split", "stacked"];
export const BENEFITS_MODES = ["sunken", "light"];
export const BENEFITS_ICON_COLORS = ["blue", "gradient"];

/** Benefit tiles of the Eye Tracking page. Icons: closest Lucide match to the Figma line icons. */
export const BENEFITS_ITEMS = [
  {
    icon: "smartphone",
    title: "No Extra Hardware Required",
    text: [
      "Using machine learning technology, a custom gaze estimation solution is able to track eye and head movements with high accuracy (within 15-20mm on average) using the front camera of a smartphone or webcam.",
      "The user of your eye tracking software can participate in research on the other side of the world. In addition, the expansion, scaling, and relocation of your eye tracking system is a matter of algorithm development, not expensive lab expansion and extra equipment purchases.",
    ],
  },
  {
    icon: "move-3d",
    title: "Multiple Coordinates",
    text: [
      "Competitive eye tracking software solutions (e.g. Tobii) only provide X and Y gaze coordinates. The gaze estimation systems we build are able to return multiple coordinates, data points and insights, allowing our solution to have a wide range of applications and support unusual edge cases, using and returning more data for you to use.",
    ],
  },
  {
    icon: "layout-grid",
    title: "Solution Customization",
    text: [
      "Eye tracking software solutions that we build are modular. This means that individual algorithms in your end solution can be easily updated or replaced.",
      "In this rapidly evolving technology, a new solution or better standard for updating your gaze estimation system is available in hours, not weeks.",
    ],
  },
  {
    icon: "chart-column",
    title: "Custom Data Visualization",
    text: [
      "Having data and understanding data are two different things. DAC.digital is also a team of experienced user experience designers and analysts who can help you create a custom data visualization tailored to the needs of your project.",
      "We can easily build 2D and 3D gaze data visualizations, saccades, scanpaths, heat maps, transition probabilities, interest sequences, and design a custom dashboard that shows eye tracking results.",
    ],
  },
  {
    icon: "lock-keyhole",
    title: "You own the IP, you are in control",
    text: [
      "Your eye tracking solution is not hostage to an external software or hardware vendor. You own the IP of the system we build for you, and you develop it as you see fit. This means that not only is there no risk that your system will not be supported, but that the development of new and changing features is entirely dependent on your business strategy.",
    ],
  },
];

/**
 * One benefit tile: 32 px Lucide icon, H3 in H5 size, one or two paragraphs.
 *
 * @param {object} props
 * @param {string} [props.icon=""] Lucide name; empty hides the icon
 * @param {string} props.title 2 lines max
 * @param {string[]|string} props.text paragraphs, about 350 characters in total
 * @param {"blue"|"gradient"} [props.iconColor="blue"]
 */
export const benefitCard = ({ icon = "", title, text = [], iconColor = "blue" }) => {
  const paragraphs = (Array.isArray(text) ? text : [text]).filter(Boolean);
  return (
    `<article class="dac-benefit-card">` +
    (icon
      ? `<span class="dac-benefit-card__icon">${lucide(icon, { size: 32, gradient: iconColor === "gradient" })}</span>`
      : "") +
    `<h3 class="dac-benefit-card__title">${nbsp(title)}</h3>` +
    paragraphs.map((paragraph) => `<p class="dac-benefit-card__text">${paragraph}</p>`).join("") +
    `</article>`
  );
};

/**
 * Benefits: H2 and a grid of benefit tiles (Figma desktop 918:5168, mobile 918:5610).
 * split (Figma): heading in columns 1 to 4, tiles 2 per row in columns 5 to 12; an odd last tile spans the row.
 * stacked: heading above, tiles 3 per row on desktop.
 * Tablet: heading above, 2 per row. Mobile: 1 per row.
 *
 * @param {object} props
 * @param {string} [props.title] H2, no period at the end
 * @param {Array<{icon?: string, title: string, text: string[]|string}>} [props.items]
 * @param {"split"|"stacked"} [props.layout="split"]
 * @param {"sunken"|"light"} [props.mode="sunken"] ground; tiles are white on sunken, sunken on light
 * @param {"blue"|"gradient"} [props.iconColor="blue"] Cool Blue stroke (Figma) or the brand gradient
 * @param {string} [props.className=""]
 */
export const benefits = ({
  title = "The Best Way to Ensure Full Flexibility and Control Over the Solution is to Build a Dedicated Eye Tracking System",
  items = BENEFITS_ITEMS,
  layout = "split",
  mode = "sunken",
  iconColor = "blue",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    "dac-benefits",
    `dac-benefits--${layout}`,
    mode === "sunken" && "dac-section--sunken",
    mode === "light" && "dac-benefits--light",
    className,
  )}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, lead: "", layout }) +
  `<ul class="dac-benefits__list">` +
  items
    .map((item) => `<li class="dac-benefits__item" data-reveal>${benefitCard({ iconColor, ...item })}</li>`)
    .join("") +
  `</ul>` +
  `</div></div></section>`;
