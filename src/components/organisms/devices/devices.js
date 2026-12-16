import "./devices.css";
import { eyebrow } from "../../atoms/eyebrow/eyebrow.js";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

export const DEVICES_MODES = ["sunken", "light"];

/** Device cards of the Eye Tracking page. Photos stay in color: they show the heatmaps. */
export const DEVICES_ITEMS = [
  {
    label: "Mobile",
    title: "Smartphone Eye Tracking",
    image: "devices/smartphone-eye-tracking.jpg",
    alt: "A woman looks at a smartphone that shows an eye tracking heatmap",
    href: "",
  },
  {
    label: "Webcam",
    title: "Webcam Eye Tracking",
    image: "devices/webcam-eye-tracking.jpg",
    alt: "A person types on a laptop that shows an eye tracking heatmap",
    href: "",
  },
  {
    label: "Desktop",
    title: "Desktop Eye Tracking",
    image: "devices/desktop-eye-tracking.jpg",
    alt: "A man works on a laptop that shows an eye tracking heatmap",
    href: "",
  },
];

/**
 * One device card: photo (4:3) on the left half, label and title on the right half,
 * brand particle ornament in the bottom right corner. With `href` the whole card is a link.
 *
 * @param {object} props
 * @param {string} props.label short uppercase label (eyebrow without marker), about 12 characters
 * @param {string} props.title card title, 2 lines max
 * @param {string} props.image path for asset()
 * @param {string} props.alt alternative text of the photo
 * @param {string} [props.href=""] makes the card a link
 */
export const deviceCard = ({ label, title, image, alt = "", href = "" }) =>
  `<article class="${cx("dac-device-card", href && "dac-device-card--link")}">` +
  `<div class="dac-device-card__media">` +
  `<img class="dac-device-card__photo" src="${asset(image)}" alt="${alt}" width="640" height="480" loading="lazy" decoding="async">` +
  `</div>` +
  `<div class="dac-device-card__body">` +
  (label ? eyebrow({ text: label, marker: false, className: "dac-device-card__label" }) : "") +
  `<h3 class="dac-device-card__title">` +
  (href ? `<a class="dac-device-card__link" href="${href}">${nbsp(title)}</a>` : nbsp(title)) +
  `</h3>` +
  `</div>` +
  `<img class="dac-device-card__ornament" src="${asset("devices/ornament.svg")}" alt="" width="120" height="120" aria-hidden="true">` +
  `</article>`;

/**
 * Devices: a row of device cards (Figma desktop 918:5148, mobile 918:5591).
 * Desktop: 3 cards of 4 columns. Tablet: 2 per row. Mobile: 1 per row.
 *
 * @param {object} props
 * @param {Array<{label: string, title: string, image: string, alt: string, href?: string}>} [props.items]
 * @param {string} [props.title=""] optional H2 above the cards (none in Figma); empty hides it
 * @param {"sunken"|"light"} [props.mode="sunken"] ground; cards are white on sunken, sunken on light
 * @param {boolean} [props.links=false] documentation helper: turns every card into a link (href "#")
 * @param {string} [props.className=""]
 */
export const devices = ({
  items = DEVICES_ITEMS,
  title = "",
  mode = "sunken",
  links = false,
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    "dac-devices",
    mode === "sunken" && "dac-section--sunken",
    mode === "light" && "dac-devices--light",
    className,
  )}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  (title ? sectionHeading({ title, lead: "", layout: "stacked" }) : "") +
  `<ul class="dac-devices__list">` +
  items
    .map(
      (item) =>
        `<li class="dac-devices__item" data-reveal>${deviceCard({ ...item, href: item.href || (links ? "#" : "") })}</li>`,
    )
    .join("") +
  `</ul>` +
  `</div></div></section>`;
