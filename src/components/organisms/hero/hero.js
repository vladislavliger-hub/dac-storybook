import "./hero.css";
import { eyebrow as eyebrowAtom } from "../../atoms/eyebrow/eyebrow.js";
import { button } from "../../atoms/button/button.js";
import { stat } from "../../molecules/stat/stat.js";
import { asset } from "../../../utils/asset.js";
import { icon } from "../../../utils/icon.js";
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

/** BOT phases for the image overlay (Figma 1144:2817 desktop, 1144:2839 mobile). */
export const BOT_PHASES = [
  { title: "Build", text: "hire and set up" },
  { title: "Operate", text: "employ and run" },
  { title: "Transfer", text: "hand over" },
  { title: "Your own team", short: "Your team", people: 5 },
];

/**
 * Phase overlay: a dark plate on the bottom edge of the image with one progress line
 * (gradient under every phase but the last, white under the last one: the outcome) and one cell per phase.
 * @param {Array<{title: string, text?: string, short?: string, people?: number}>} phases
 */
const phaseOverlay = (phases) =>
  `<div class="dac-hero__phases" style="--_phases: ${phases.length}">` +
  `<div class="dac-hero__phases-progress" aria-hidden="true">` +
  `<span class="dac-hero__phases-bar"></span><span class="dac-hero__phases-bar dac-hero__phases-bar--outcome"></span>` +
  `</div>` +
  `<ol class="dac-hero__phases-list">` +
  phases
    .map(
      ({ title, text = "", short = "", people = 0 }) =>
        `<li class="dac-hero__phase">` +
        `<span class="dac-hero__phase-title">` +
        (short
          ? `<span class="dac-hero__phase-full">${title}</span><span class="dac-hero__phase-short">${short}</span>`
          : title) +
        `</span>` +
        (people > 0
          ? `<span class="dac-hero__phase-people" aria-hidden="true">${icon("user", { size: 16 }).repeat(people)}</span>`
          : text
            ? `<span class="dac-hero__phase-text">${text}</span>`
            : "") +
        `</li>`,
    )
    .join("") +
  `</ol></div>`;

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
 * @param {Array<{icon?: string, value: string, label: string}>} [props.stats] full only, 2 or 3 items (stat molecule).
 *   Stats without icons (BOT) sit side by side on mobile too (2 columns each, Figma 1112:2825); with icons they stack.
 * @param {{label: string, href: string, arrow?: boolean}|null} [props.cta] primary button; null hides it.
 *   arrow (default true) shows the short gradient arrow.
 * @param {{label: string, href: string, arrow?: boolean}|null} [props.secondaryCta=null] secondary button next to
 *   the primary (wraps below it on narrow screens); arrow defaults to true, the BOT hero sets false.
 * @param {Array<{title: string, text?: string, short?: string, people?: number}>|null} [props.phases=null]
 *   phase overlay on the bottom edge of the image (BOT, Figma 1144:2817 desktop, 1144:2839 mobile): a dark plate,
 *   one progress line (gradient under every phase but the last, white under the last one, the outcome) and one cell
 *   per phase. Desktop and tablet: title (P bold) and text (caption); people draws that many Lucide user icons
 *   instead of the text. Mobile: titles only, short replaces the title. 3 to 5 phases. null or [] hides the overlay.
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
  secondaryCta = null,
  phases = null,
  className = "",
} = {}) => {
  const full = content === "full";
  const img = image || DEFAULT_IMAGE;
  const kind = img.kind === "cover" ? "cover" : "photo";
  const focus = img.position ? ` style="--_focus: ${img.position}"` : "";
  const showStats = full && Array.isArray(stats) && stats.length > 0;
  const plainStats = showStats && stats.every((item) => !item.icon);
  const hasPhases = Array.isArray(phases) && phases.length > 0;
  const hasCta = Boolean(cta && cta.label);
  const hasSecondary = Boolean(secondaryCta && secondaryCta.label);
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
    (hasCta || hasSecondary
      ? `<div class="dac-hero__cta">` +
        (hasCta
          ? button({ label: cta.label, href: cta.href || "#", kind: "primary", mode: "dark", arrow: cta.arrow !== false })
          : "") +
        (hasSecondary
          ? button({
              label: secondaryCta.label,
              href: secondaryCta.href || "#",
              kind: "secondary",
              mode: "dark",
              arrow: secondaryCta.arrow !== false,
            })
          : "") +
        `</div>`
      : "") +
    `</div>` +
    `<figure class="${cx("dac-hero__media", hasPhases && "dac-hero__media--phases")}"${focus}>` +
    (imageMobile && imageMobile.src
      ? `<picture><source media="(max-width: 1279.98px)" srcset="${imageMobile.src}" width="1200" height="680">${imgTag}</picture>`
      : imgTag) +
    (img.overlay || "") +
    (hasPhases ? phaseOverlay(phases) : "") +
    `</figure>` +
    `</div></div>` +
    (showStats
      ? `<div class="dac-hero__stats-band"><div class="dac-container"><ul class="${cx("dac-grid dac-hero__stats", plainStats && "dac-hero__stats--plain")}">` +
        stats.map((item) => `<li class="dac-hero__stat">${stat({ ...item, mode: "dark" })}</li>`).join("") +
        `</ul></div></div>`
      : "") +
    `</section>`
  );
};
