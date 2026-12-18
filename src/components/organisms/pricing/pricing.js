import "./pricing.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { tile } from "../tile-grid/tile-grid.js";
import { cx } from "../../../utils/html.js";

/** Pricing paragraphs of the BOT page (Figma 1111:2324). */
export const PRICING_TEXT = [
  "You pay salaries and employer costs at cost, with no markup. There is no separate employer-of-record fee and no setup fee. The monthly report shows headcount, cost per person, absence and turnover. Optional services, such as office search, are priced on request.",
  "Our margin sits in three fees only: Build, Operate and Transfer. All three are fixed per person in the offer before Build starts. They end at transfer. We put the formula in writing in the first proposal.",
  "The Transfer fee is part of the fixed per-person cost. Compare the total first-year cost of each offer.",
];

/** Incentives card (Figma 1111:2335). */
export const PRICING_CARD = {
  icon: "chart-line",
  title: "Check which public incentives apply to you",
  text: "Poland offers R&D tax relief, IP Box and Polish Investment Zone exemptions. We guide you through them. We work with PAIH and the city investor offices. Ask for the 2026 incentives brief.",
};

let uid = 0;

/**
 * Pricing: how the client pays, with a side card (Figma desktop 1111:2324, mobile 1114:3062).
 * H2 with a gradient phrase; text column (paragraphs and a link button) and a card (tile: 32 px
 * Cool Blue icon, H3 in H4 size, paragraph) in the other fill.
 * - Desktop: text in columns 1 to 6, card in columns 7 to 12, top aligned.
 * - Tablet and mobile: text, link, then the card, stacked.
 *
 * @param {object} props
 * @param {string} [props.title="Pay salaries at cost and fees that end at transfer"] H2, no period
 * @param {string} [props.highlight="end at transfer"] one phrase of the title in the gradient
 * @param {string[]} [props.text=PRICING_TEXT] 1 to 4 paragraphs
 * @param {{label: string, href: string}|null} [props.link] link button under the text; null hides it
 * @param {{icon?: string, title: string, text: string}|null} [props.card=PRICING_CARD] null hides the card (text then spans 8 columns)
 * @param {"sunken"|"light"} [props.ground="sunken"] section ground (Figma: sunken, white card)
 * @param {string} [props.id] id of the H2; generated when empty
 * @param {string} [props.className=""]
 */
export const pricing = ({
  title = "Pay salaries at cost and fees that end at transfer",
  highlight = "end at transfer",
  text = PRICING_TEXT,
  link = { label: "Get the fee formula for your team: book a call", href: "#" },
  card = PRICING_CARD,
  ground = "sunken",
  id = "",
  className = "",
} = {}) => {
  const titleId = id || `dac-pricing-title-${++uid}`;
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" && "dac-section--sunken",
      "dac-pricing",
      !card && "dac-pricing--text-only",
      className,
    )}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead: "", id: titleId, className: "dac-pricing__heading" }) +
    `<div class="dac-pricing__text" data-reveal>` +
    text.map((paragraph) => `<p>${paragraph}</p>`).join("") +
    (link && link.label
      ? `<div class="dac-pricing__action">${button({ kind: "link", label: link.label, href: link.href })}</div>`
      : "") +
    `</div>` +
    (card
      ? tile({
          icon: card.icon,
          title: card.title,
          content: [card.text],
          titleSize: "h4",
          tag: "div",
          className: "dac-pricing__card",
        })
      : "") +
    `</div></div></section>`
  );
};
