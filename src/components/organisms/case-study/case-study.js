import "./case-study.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { eyebrow as eyebrowAtom } from "../../atoms/eyebrow/eyebrow.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

/** Default image: the Eye Tracking page case study (Figma 918:5223), 640 x 355, shown at its natural ratio. */
export const CASE_STUDY_IMAGE = {
  src: asset("case-study/eye-tracker-mobile-research.jpg"),
  alt: "Gaze estimation demo: webcam view of a face next to a phone screen with the estimated point of gaze",
  width: 640,
  height: 355,
};

export const CASE_STUDY_TEXT = [
  "For our partner Eye Square GmbH, we developed an AI screen-based gaze estimation system for in-context market research. Traditional lab-based methods require specialized eye gaze devices. Our AI solution, however, enabled remote gaze estimation using standard mobile phones and webcams to do consumer behavior analysis in the real-world and at scale.",
  "We integrated machine learning models that were trained on diverse datasets to improve accuracy under varying lighting conditions, head movements, and device types. This approach increased the scalability and accessibility of eye-tracking research and helped acquire deeper insights into user attention and engagement in natural environments.",
];

/**
 * TensorFlow page case studies (Figma 991:4985 desktop, 993:5237 mobile), list variant:
 * a lead case with a photo, then a compact row without a photo. Eyebrows are hidden in Figma.
 */
export const TF_CASE_STUDIES = {
  eyebrow: "",
  title: "Real-life TensorFlow Development Services Case Studies from DAC.digital’s Portfolio",
  cases: [
    {
      title: "Livestock Health Monitoring Solution",
      paragraphs: [
        "This project aimed to help farmers reduce the use of antibiotics and prevent the spread of disease in their herds. TensorFlow played a key role in creating the AI models for disease prediction. One algorithm used data from cow collars to predict diseases such as ketosis, while the other analyzed milk composition to detect early signs of acidosis. To process the data and make accurate predictions, we used recurrent neural networks (RNNs) in TensorFlow and reduced the time to detect disease by three times, allowing farmers to act faster. The system also integrated with IoT devices, allowing farmers to get real-time updates on their herds.",
      ],
      cta: { label: "Read case study", href: "#" },
      image: {
        src: asset("case-study/livestock-health-monitoring.webp"),
        alt: "Cows grazing in a pasture with tracking markers, a temperature chart and an “Isolate now” alert",
        width: 1200,
        height: 800,
      },
    },
    {
      title: "Smart Equipment that Informs Users About Fall Risks",
      paragraphs: [
        "This project required us to develop an AI vision system that tracks every step users take. Our team created an AI algorithm that detects early signs of instability, providing a proactive approach to fall prevention. The system’s data will be used in clinical trials to detect the early onset of conditions that can lead to falls.",
      ],
    },
  ],
};

const mediaFigure = (image, className = "") =>
  `<figure class="${cx("dac-case-study__media", className)}" data-reveal>` +
  `<img class="dac-case-study__image" src="${image.src}" alt="${image.alt || ""}"` +
  (image.width ? ` width="${image.width}" height="${image.height}"` : "") +
  ` loading="lazy" decoding="async">` +
  `</figure>`;

/**
 * One case of the list variant. With a photo: text in columns 1 to 5 and the photo from column 7
 * (lead row). Without a photo: the H3 in columns 1 to 5 and the text from column 7 (compact row).
 */
const caseItem = ({ eyebrow = "", title, paragraphs = [], cta = null, image = null }, mode, caseId) => {
  const hasImage = Boolean(image && image.src);
  const head =
    (eyebrow ? eyebrowAtom({ text: eyebrow, mode, className: "dac-case-study__eyebrow" }) : "") +
    `<h3 class="dac-case-study__case-title" id="${caseId}">${nbsp(title)}</h3>`;
  const body =
    (paragraphs.length
      ? `<div class="dac-case-study__body">${paragraphs.map((text) => `<p>${text}</p>`).join("")}</div>`
      : "") +
    (cta && cta.label
      ? `<div class="dac-case-study__actions">${button({ label: cta.label, href: cta.href || "#", kind: "primary", mode })}</div>`
      : "");
  return (
    `<article class="${cx("dac-case-study__case", hasImage ? "dac-case-study__case--lead" : "dac-case-study__case--compact")}" aria-labelledby="${caseId}">` +
    (hasImage
      ? `<div class="dac-case-study__text" data-reveal>${head}${body}</div>` + mediaFigure(image)
      : `<div class="dac-case-study__case-head" data-reveal>${head}</div><div class="dac-case-study__case-body" data-reveal>${body}</div>`) +
    `</article>`
  );
};

/**
 * Case study highlight: a panel with an eyebrow, an H2, one or two paragraphs and ONE primary
 * button, next to a photo at its natural ratio. Dark by default, with the gradient strip on top.
 * Figma 918:5213 (desktop), 918:5648 (mobile).
 *
 * List variant (pass cases): the H2 across the grid, then several cases separated by hairlines
 * (TensorFlow, Figma 991:4985 desktop, 993:5237 mobile). A case with a photo is a lead row (text in
 * columns 1 to 5, photo from column 7); a case without one is a compact row (H3 in columns 1 to 5,
 * text from column 7). Case titles are H3 (H4 size on mobile, H3 from tablet). One primary button
 * per case at most; in Figma only the lead case has one. Tablet and mobile stack everything; on
 * mobile a lead photo bleeds to the screen edges and replaces the hairline before the next case.
 *
 * @param {object} props
 * @param {string} [props.eyebrow="Case Study"] about 32 characters; empty hides it
 * @param {string} [props.title="AI Eye Tracker for Mobile Market Research"] max 2 lines, no period
 * @param {string} [props.highlight=""] optional gradient phrase in the title (1 to 3 words)
 * @param {string[]} [props.paragraphs] 1 or 2 paragraphs, about 360 characters each
 * @param {{label: string, href: string}} [props.cta] the only button of the block (primary)
 * @param {{src: string, alt: string, width: number, height: number}} [props.image] any ratio; it is not cropped
 * @param {boolean} [props.showImage=true]
 * @param {"dark"|"light"} [props.mode="dark"] dark panel (ink ground, strip) or light (sunken ground)
 * @param {Array<{eyebrow?: string, title: string, paragraphs?: string[], cta?: {label: string, href: string}|null, image?: {src: string, alt: string, width: number, height: number}|null}>} [props.cases=[]]
 *   list variant: 2 or 3 cases; the first one usually with a photo. When set, paragraphs, cta,
 *   image and showImage of the single variant are ignored and title is the section H2.
 * @param {string} [props.id="case-study-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const caseStudy = ({
  eyebrow = "Case Study",
  title = "AI Eye Tracker for Mobile Market Research",
  highlight = "",
  paragraphs = CASE_STUDY_TEXT,
  cta = { label: "Read the full case study", href: "#" },
  image = CASE_STUDY_IMAGE,
  showImage = true,
  mode = "dark",
  cases = [],
  id = "case-study-title",
  className = "",
} = {}) => {
  const dark = mode === "dark";
  if (Array.isArray(cases) && cases.length) {
    return (
      `<section class="${cx(
        "dac-section",
        dark ? "dac-section--dark dac-section--strip" : "dac-section--sunken",
        "dac-case-study",
        "dac-case-study--list",
        dark && "dac-case-study--dark",
        className,
      )}" aria-labelledby="${id}">` +
      `<div class="dac-container"><div class="dac-grid">` +
      sectionHeading({ eyebrow, title, highlight, lead: "", mode, id, className: "dac-case-study__intro" }) +
      `<div class="dac-case-study__cases">` +
      cases.map((item, index) => caseItem(item, mode, `${id}-case-${index + 1}`)).join("") +
      `</div>` +
      `</div></div></section>`
    );
  }
  const hasImage = showImage && image && image.src;
  return (
    `<section class="${cx(
      "dac-section",
      dark ? "dac-section--dark dac-section--strip" : "dac-section--sunken",
      "dac-case-study",
      dark && "dac-case-study--dark",
      !hasImage && "dac-case-study--no-image",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-case-study__text" data-reveal>` +
    sectionHeading({ eyebrow, title, highlight, lead: "", mode, id, className: "dac-case-study__heading" }) +
    (paragraphs.length
      ? `<div class="dac-case-study__body">${paragraphs.map((text) => `<p>${text}</p>`).join("")}</div>`
      : "") +
    (cta && cta.label
      ? `<div class="dac-case-study__actions">${button({ label: cta.label, href: cta.href, kind: "primary", mode })}</div>`
      : "") +
    `</div>` +
    (hasImage ? mediaFigure(image) : "") +
    `</div></div></section>`
  );
};
