import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";
import "./webinar.css";

export const WEBINAR_GROUNDS = ["sunken", "light"];

let uid = 0;

const plainText = (html = "") =>
  String(html)
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/"/g, "&quot;");

/**
 * Video area: a still image under a dark scrim with a play button and a caption.
 * The whole area is one <button> with an accessible name; it carries the video address in
 * `data-video-url` for the site script that opens the player (no player here). The caption is a
 * plain link to the same address, so the video stays reachable without JavaScript.
 *
 * @param {object} props
 * @param {string} [props.image="webinar/webinar-recording.jpg"] path for asset(); 16:9 crop
 * @param {string} [props.label="Play video"] start of the button's accessible name; the title follows
 * @param {string} [props.title=""] video title, added to the accessible name
 * @param {string} [props.videoUrl="#"] video address; empty renders the caption as plain text
 * @param {string} [props.caption="YouTube · webinar recording"]
 */
export const videoPlayer = ({
  image = "webinar/webinar-recording.jpg",
  label = "Play video",
  title = "",
  videoUrl = "#",
  caption = "YouTube · webinar recording",
} = {}) => {
  const name = title ? `${label}: ${plainText(title)}` : label;
  return (
    `<div class="dac-webinar__video" data-reveal>` +
    `<button class="dac-webinar__player" type="button" aria-label="${name}"${videoUrl ? ` data-video-url="${videoUrl}"` : ""}>` +
    `<img class="dac-webinar__image" src="${asset(image)}" alt="" width="640" height="480" loading="lazy" decoding="async">` +
    `<span class="dac-webinar__play" aria-hidden="true">` +
    `<img class="dac-webinar__play-icon" src="${asset("webinar/play.svg")}" alt="" width="28" height="32">` +
    `</span>` +
    `</button>` +
    (caption
      ? `<p class="dac-webinar__caption">` +
        (videoUrl ? `<a class="dac-webinar__link" href="${videoUrl}">${caption}</a>` : caption) +
        `</p>`
      : "") +
    `</div>`
  );
};

/**
 * Webinar: a title and a video still with a play button (Figma desktop 918:5355, mobile 918:5776).
 * Desktop: title in columns 1 to 4, video in columns 5 to 12 (16:9). Tablet and mobile: title above,
 * video full width.
 *
 * @param {object} props
 * @param {string} [props.title="Webinar: How AI in Eye Tracking Can Get You Powerful Consumer Insights"] H2, no period at the end
 * @param {string} [props.highlight=""] one key phrase of the title in the gradient (max one per screen)
 * @param {string} [props.lead=""] optional short text under the title
 * @param {string} [props.image="webinar/webinar-recording.jpg"] video still, path for asset()
 * @param {string} [props.videoUrl="#"] video address (button data attribute and caption link); empty: caption as text
 * @param {string} [props.caption="YouTube · webinar recording"] small text on the still; empty hides it
 * @param {string} [props.playLabel="Play video"] start of the play button's accessible name
 * @param {"sunken"|"light"} [props.ground="sunken"] sunken (Figma) or white ground
 * @param {string} [props.className=""]
 */
export const webinar = ({
  title = "Webinar: How AI in Eye Tracking Can Get You Powerful Consumer Insights",
  highlight = "",
  lead = "",
  image = "webinar/webinar-recording.jpg",
  videoUrl = "#",
  caption = "YouTube · webinar recording",
  playLabel = "Play video",
  ground = "sunken",
  className = "",
} = {}) => {
  const id = `dac-webinar-title-${++uid}`;
  return (
    `<section class="${cx("dac-section", ground === "sunken" && "dac-section--sunken", "dac-webinar", className)}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead, layout: "split", id }) +
    videoPlayer({ image, label: playLabel, title, videoUrl, caption }) +
    `</div></div></section>`
  );
};
