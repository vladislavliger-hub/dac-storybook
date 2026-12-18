import { benefitCard } from "../benefits/benefits.js";
import { cx, highlight as highlightPhrase, nbsp } from "../../../utils/html.js";
import "./feature-tiles.css";

export const FEATURE_TILES_TITLE_SIZES = ["h2", "h3"];
export const FEATURE_TILES_GROUNDS = ["sunken", "light"];

/** IT Audit, "What you get" (Figma 980:4789 desktop, 984:1146 mobile): heading, lead, tile group title, 4 tiles with text. */
export const FEATURE_TILES_IT_BENEFITS = {
  title: "What You Get: A 2-\u2060Week DevOps-\u2060Focused IT Audit",
  titleSize: "h2",
  lead: "As part of our larger DevOps services, we offer a DevOps IT audit, that’s a two-week-long deep-dive into your infrastructure, CI/CD pipelines, and operational resilience.",
  tilesTitle: "Benefits of IT Audit",
  items: [
    { icon: "rocket", title: "Achieve faster time to market", text: "It’s time to finally identify bottlenecks in your delivery flow." },
    { icon: "lock-keyhole", title: "Find vulnerabilities", text: "Secure weak spots before someone finds them." },
    { icon: "cloud", title: "Reduce costs", text: "Optimize cloud use to your needs and scale down in slower periods." },
    { icon: "target", title: "Be in control", text: "Know exactly what’s working (and what’s not)." },
  ],
};

/** IT Audit, "Hidden risks" (Figma 980:4743 desktop, 984:1106 mobile): a long heading in H3 size and 4 title-only tiles. */
export const FEATURE_TILES_IT_RISKS = {
  title: "All might be working well on the surface of your setup, but underneath there can be:",
  titleSize: "h3",
  lead: "",
  tilesTitle: "",
  items: [
    { icon: "chart-column", title: "Hidden bottlenecks" },
    { icon: "sliders-horizontal", title: "Misconfigurations" },
    { icon: "refresh-cw", title: "Missed automation opportunities" },
    { icon: "shield-check", title: "Security blind spots" },
  ],
};

let uid = 0;

/**
 * Feature tiles: a split section with the heading (and an optional lead) on the left and icon tiles
 * on the right, 2 per row (Figma IT Audit: "What you get" 980:4789 / 984:1146, "Hidden risks" 980:4743 / 984:1106).
 * The tiles are the Benefits tiles (benefitCard: 32 px Cool Blue Lucide icon, H5 title, optional text).
 * Desktop: heading in columns 1 to 4, tiles in columns 5 to 12 under an optional H4 group title.
 * Tablet: heading above, tiles 2 per row. Mobile: tiles 1 per row; title-only tiles turn into a
 * row with the icon left of the title (compact).
 * Differs from Benefits in the lead under the heading, the group title above the tiles, the H3 size
 * for a long heading sentence and the compact mobile tiles.
 *
 * @param {object} props
 * @param {string} [props.title] H2, no period at the end (a closing colon is fine), 2 to 4 lines in columns 1 to 4
 * @param {"h2"|"h3"} [props.titleSize="h2"] h3 for a long heading sentence ("All might be working well…")
 * @param {string} [props.highlight=""] one phrase of the title in the gradient (h2 size only, max one per screen)
 * @param {string} [props.lead=""] P paragraph under the title, about 200 characters; empty hides it
 * @param {string} [props.tilesTitle=""] H4 line above the tiles ("Benefits of IT Audit"); empty hides it
 * @param {Array<{icon?: string, title: string, text?: string|string[]}>} [props.items] 2 to 6 tiles; title 2 lines, text about 120 characters
 * @param {"sunken"|"light"} [props.ground="sunken"] sunken ground with white tiles (Figma) or white ground with sunken tiles
 * @param {string} [props.className=""]
 */
export const featureTiles = ({
  title = FEATURE_TILES_IT_BENEFITS.title,
  titleSize = "h2",
  highlight = "",
  lead = FEATURE_TILES_IT_BENEFITS.lead,
  tilesTitle = FEATURE_TILES_IT_BENEFITS.tilesTitle,
  items = FEATURE_TILES_IT_BENEFITS.items,
  ground = "sunken",
  className = "",
} = {}) => {
  const id = `dac-feature-tiles-title-${++uid}`;
  const compact = items.every((item) => !item.text || (Array.isArray(item.text) && !item.text.length));
  const size = titleSize === "h3" ? "h3" : "h2";
  const heading = size === "h2" ? highlightPhrase(title, highlight) : title;
  return (
    `<section class="${cx(
      "dac-section",
      "dac-feature-tiles",
      ground === "light" ? "dac-feature-tiles--light" : "dac-section--sunken",
      compact && "dac-feature-tiles--compact",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<header class="dac-feature-tiles__heading" data-reveal>` +
    `<h2 class="dac-feature-tiles__title dac-${size}" id="${id}">${nbsp(heading)}</h2>` +
    (lead ? `<p class="dac-feature-tiles__lead">${lead}</p>` : "") +
    `</header>` +
    `<div class="dac-feature-tiles__content">` +
    (tilesTitle ? `<h3 class="dac-feature-tiles__group-title dac-h4">${nbsp(tilesTitle)}</h3>` : "") +
    `<ul class="dac-feature-tiles__list">` +
    items
      .map((item) => `<li class="dac-feature-tiles__item" data-reveal>${benefitCard({ text: [], ...item })}</li>`)
      .join("") +
    `</ul>` +
    `</div>` +
    `</div></div></section>`
  );
};
