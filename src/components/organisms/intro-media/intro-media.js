import "./intro-media.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";

/** TensorFlow page intro (Figma 990:4987 desktop, 993:5144 mobile). */
export const INTRO_MEDIA_TF = {
  title: "Build and Optimize Custom TensorFlow Models",
  text: "Get a team that covers the entire AI project lifecycle, from discovery workshops to full-scale deployment. We specialize in creating custom AI solutions, including software development, hardware integration, and scalable architectures.",
  image: {
    src: "intro-media/tensorflow-team.webp",
    alt: "Two engineers at their desks, monitors with a 3D model and code, electronics on the desk",
    width: 1060,
    height: 707,
  },
};

/**
 * Intro with a photo: the first block under the hero when the page opens with one statement and
 * a picture of the team or the product (TensorFlow, Figma 990:4987 desktop, 993:5144 mobile).
 * Desktop: H2 and a P big text in columns 1 to 5, vertically centred against the photo in
 * columns 7 to 12 (natural ratio, never cropped). Tablet: text in 6 of 8 columns, photo below
 * across the grid. Mobile: H2, text, photo, stacked.
 * Without a photo, use the intro organism (challenge and solution columns) instead.
 *
 * @param {object} props
 * @param {string} [props.title] H2, max 2 lines on desktop, no period
 * @param {string} [props.highlight=""] optional gradient phrase of the title (1 to 3 words)
 * @param {string|string[]} [props.text] P big, one or two paragraphs, about 250 characters in all
 * @param {{src: string, alt: string, width: number, height: number}|null} [props.image]
 *   src relative to public/img ("intro-media/file.webp"); 3:2 works best; null hides the photo
 * @param {"default"|"sunken"} [props.ground="default"] white (Figma) or #F6F6F7
 * @param {string} [props.id="intro-media-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const introMedia = ({
  title = INTRO_MEDIA_TF.title,
  highlight = "",
  text = INTRO_MEDIA_TF.text,
  image = INTRO_MEDIA_TF.image,
  ground = "default",
  id = "intro-media-title",
  className = "",
} = {}) => {
  const paragraphs = (Array.isArray(text) ? text : [text]).filter(Boolean);
  const hasImage = Boolean(image && image.src);
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" && "dac-section--sunken",
      "dac-intro-media",
      !hasImage && "dac-intro-media--no-image",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-intro-media__text" data-reveal>` +
    sectionHeading({ title, highlight, lead: "", layout: "stacked", id, className: "dac-intro-media__heading" }) +
    paragraphs.map((p) => `<p class="dac-intro-media__lead dac-p-big">${p}</p>`).join("") +
    `</div>` +
    (hasImage
      ? `<figure class="dac-intro-media__media" data-reveal>` +
        `<img class="dac-intro-media__image" src="${asset(image.src)}" alt="${image.alt || ""}"` +
        (image.width ? ` width="${image.width}" height="${image.height}"` : "") +
        ` loading="lazy" decoding="async"></figure>`
      : "") +
    `</div></div></section>`
  );
};
