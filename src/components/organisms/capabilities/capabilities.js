import "./capabilities.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

/** Default items: the Eye Tracking page (Figma 918:5199). Photos are 640 x 480 (4:3). */
export const CAPABILITY_ITEMS = [
  {
    title: "Eye Tracking",
    image: asset("capabilities/eye-tracking.jpg"),
    alt: "Three eye crops with the detected iris and a gaze direction sphere under each",
  },
  {
    title: "Head Position Tracking",
    image: asset("capabilities/head-position.jpg"),
    alt: "Driver in a car with a box around the head showing its estimated position",
  },
  {
    title: "Facial Expressions and Key Facial Features",
    image: asset("capabilities/facial-features.jpg"),
    alt: "Face of a woman with detected facial landmarks around the eyes, nose and mouth",
  },
];

/**
 * One row of the list: a small 4:3 photo and a short title. Not interactive.
 *
 * @param {object} props
 * @param {string} props.title about 45 characters, no period at the end
 * @param {string} [props.image=""] photo path from asset(); empty renders a text-only row
 * @param {string} [props.alt=""] alternative text of the photo
 * @param {boolean} [props.showImage=true]
 */
export const capabilityItem = ({ title, image = "", alt = "", showImage = true }) =>
  `<li class="${cx("dac-capabilities__item", !(showImage && image) && "dac-capabilities__item--text-only")}" data-reveal>` +
  (showImage && image
    ? `<img class="dac-capabilities__photo" src="${image}" alt="${alt}" width="640" height="480" loading="lazy" decoding="async">`
    : "") +
  `<h3 class="dac-capabilities__title">${nbsp(title)}</h3>` +
  `</li>`;

/**
 * Capabilities: a split section heading (columns 1 to 4) and a ruled list of capabilities,
 * each with a small photo (columns 5 to 12). Figma 918:5199 (desktop), 918:5636 (mobile).
 *
 * @param {object} props
 * @param {string} [props.title="The main capabilities of our solution"] max 2 lines, no period
 * @param {string} [props.lead=""] optional intro under the title
 * @param {Array<{title: string, image?: string, alt?: string}>} [props.items] 2 to 6 items
 * @param {boolean} [props.showImages=true] photos on or off
 * @param {"default"|"sunken"} [props.ground="default"] white or #F6F6F7 section ground
 * @param {string} [props.id="capabilities-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const capabilities = ({
  title = "The main capabilities of our solution",
  lead = "",
  items = CAPABILITY_ITEMS,
  showImages = true,
  ground = "default",
  id = "capabilities-title",
  className = "",
} = {}) =>
  `<section class="${cx("dac-section", ground === "sunken" && "dac-section--sunken", "dac-capabilities", className)}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, lead, layout: "split", id }) +
  `<ul class="dac-capabilities__list">` +
  items.map((item) => capabilityItem({ ...item, showImage: showImages })).join("") +
  `</ul>` +
  `</div></div></section>`;
