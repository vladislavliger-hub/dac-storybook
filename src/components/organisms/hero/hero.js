import "./hero.css";
import { eyebrow as eyebrowAtom } from "../../atoms/eyebrow/eyebrow.js";
import { button } from "../../atoms/button/button.js";
import { stat } from "../../molecules/stat/stat.js";
import { asset } from "../../../utils/asset.js";
import { cx, glueShortWords, highlight as highlightPhrase } from "../../../utils/html.js";

const DEFAULT_IMAGE = {
  src: asset("hero/eye-tracking.webp"),
  alt: "A woman looks at a smartphone; a beam links her eye to a gaze heatmap on the screen",
  kind: "photo",
};

const DEFAULT_STATS = [
  { icon: "target", value: "80%", label: "Target accuracy for the next phase" },
  { icon: "eye", value: "&lt;1 cm", label: "Target margin of gaze point detection error" },
];

/**
 * Hero / Service (Figma 969:1164): the first block of a service page, on the dark ground
 * with the gradient strip on top. Holds the page's only H1.
 * Desktop: text in columns 1 to 5, column 6 empty, image from column 7 bleeding to the right
 * edge of the screen. Tablet and mobile: text, then the image full width at 1200 x 680 with a
 * hard edge (no fade), then the stats. Photos get no tint or overlay.
 *
 * @param {object} props
 * @param {"full"|"short"} [props.content="full"] full adds the description and the stats row
 * @param {{src: string, alt: string, kind?: "photo"|"cover", position?: string, overlay?: string}} [props.image]
 *   kind "photo" (the default focus keeps the subject on the right) or "cover" (gradient cover, centred);
 *   position overrides object-position; overlay is extra markup inside the image frame (for example the AI image label)
 * @param {{src: string, kind?: "photo"|"cover"}|null} [props.imageMobile=null] art direction: replaces the image
 *   on mobile and tablet (stacked layout, below 1280 px), for example a colored cover when the desktop shows a photo
 *   (Figma 969:1164, Breakpoint=Mobile). The img keeps the alt text of props.image.
 * @param {string} [props.eyebrow="Deep Tech · Computer Vision"] about 32 characters, empty hides it
 * @param {string} [props.title="Custom AI Eye Tracking Software Development"] H1, 2 lines, about 45 characters, no period
 * @param {string} [props.highlight="AI Eye Tracking"] one phrase of the title (1 to 3 words) in the gradient
 * @param {string} [props.description] full only, about 160 characters
 * @param {Array<{icon: string, value: string, label: string}>} [props.stats] full only, 2 or 3 items (stat molecule)
 * @param {{label: string, href: string}|null} [props.cta] primary button; null hides it
 * @param {string} [props.className=""]
 */
export const hero = ({
  content = "full",
  image = DEFAULT_IMAGE,
  imageMobile = null,
  eyebrow = "Deep Tech · Computer Vision",
  title = "Custom AI Eye Tracking Software Development",
  highlight = "AI Eye Tracking",
  description = "We are able to achieve market-standard accuracy without the need for dedicated hardware, just using a smartphone or laptop camera as an input device.",
  stats = DEFAULT_STATS,
  cta = { label: "Book a consulting call", href: "#contact" },
  className = "",
} = {}) => {
  const full = content === "full";
  const img = image || DEFAULT_IMAGE;
  const kind = img.kind === "cover" ? "cover" : "photo";
  const focus = img.position ? ` style="--_focus: ${img.position}"` : "";
  const showStats = full && Array.isArray(stats) && stats.length > 0;
  const imgTag = `<img class="dac-hero__image" src="${img.src}" alt="${img.alt || ""}" width="1200" height="680" fetchpriority="high" decoding="async">`;

  return (
    `<section class="${cx(
      "dac-section dac-section--dark dac-section--strip dac-hero",
      `dac-hero--${full ? "full" : "short"}`,
      `dac-hero--${kind}`,
      className,
    )}">` +
    `<div class="dac-container"><div class="dac-grid dac-hero__grid">` +
    `<div class="dac-hero__text">` +
    (eyebrow ? eyebrowAtom({ text: eyebrow, mode: "dark", marker: false, className: "dac-hero__eyebrow" }) : "") +
    // Short words only, no forced last-word glue: at 36 px on a 390 px screen "Software Development" would not fit on one line; text-wrap: pretty handles the last line.
    `<h1 class="dac-hero__title dac-h1">${glueShortWords(highlightPhrase(title, highlight))}</h1>` +
    (full && description ? `<p class="dac-hero__description dac-p-big">${description}</p>` : "") +
    (cta && cta.label
      ? `<div class="dac-hero__cta">${button({ label: cta.label, href: cta.href || "#", kind: "primary", mode: "dark" })}</div>`
      : "") +
    `</div>` +
    `<figure class="dac-hero__media"${focus}>` +
    (imageMobile && imageMobile.src
      ? `<picture><source media="(max-width: 1279.98px)" srcset="${imageMobile.src}" width="1200" height="680">${imgTag}</picture>`
      : imgTag) +
    (img.overlay || "") +
    `</figure>` +
    `</div></div>` +
    (showStats
      ? `<div class="dac-hero__stats-band"><div class="dac-container"><ul class="dac-grid dac-hero__stats">` +
        stats.map((item) => `<li class="dac-hero__stat">${stat({ ...item, mode: "dark" })}</li>`).join("") +
        `</ul></div></div>`
      : "") +
    `</section>`
  );
};
