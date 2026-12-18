import "./team-stories.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { asset } from "../../../utils/asset.js";
import { icon } from "../../../utils/icon.js";
import { cx, nbsp } from "../../../utils/html.js";

/** The two teams on the Build-Operate-Transfer page, verbatim from Figma (cards 1151:2828). */
export const TEAM_STORIES = [
  {
    logo: { src: asset("team-stories/revoize.png"), alt: "Revoize logo", width: 88, height: 24 },
    title: "See Revoize take over all six people, December 2025",
    text: "We built a speech AI team of four in Poland in August 2024 and grew it to six. Revoize directed the work, we ran the team. In December 2025, all six engineers moved to Revoize.",
    value: "6 of 6",
    label: "people transferred",
    link: {
      label: "Read how we built and ran the Revoize team",
      href: "https://dac.digital/case-studies/revoize-build-operate-transfer-speech-ai-team/",
    },
  },
  {
    logo: { src: asset("team-stories/infomotion.svg"), alt: "Infomotion logo", width: 55, height: 40 },
    // "5 to 20+" stays on one line, as in Figma
    title: "See Infomotion’s centre grow from 5&nbsp;to&nbsp;20+ engineers",
    text: "We built a delivery centre in Poland for Infomotion, starting with five engineers. Infomotion directs the work, we run the team. Today it has 20+ engineers on 15+ client project streams.",
    value: "5 → 20+",
    label: "engineers in Poland",
    link: {
      label: "Read how we built and run the Infomotion centre",
      href: "https://dac.digital/case-studies/infomotion-delivery-centre-poland/",
    },
  },
];

let uid = 0;

/** "5 → 20+": the arrow is the Lucide arrow-right icon; screen readers hear "5 to 20+". */
const factValue = (value) =>
  String(value)
    .split("→")
    .map((part) => part.trim())
    .join(`<span class="dac-team-stories__arrow">${icon("arrow-right", { size: 20, label: "to" })}</span>`);

/**
 * One team card: logo, H3 title, text, then under a hairline the number with its label and the link.
 * @param {object} story
 * @param {{src: string, alt: string, width: number, height: number}} [story.logo] dark logo, max 160 x 40
 * @param {string} story.title H3, max 2 lines
 * @param {string} story.text about 220 characters
 * @param {string} [story.value] up to about 8 characters; "→" is drawn as the Lucide arrow-right icon
 * @param {string} [story.label] about 30 characters, sentence case
 * @param {{label: string, href: string}} [story.link] link button (wraps on narrow cards)
 */
export const teamStory = ({ logo, title, text, value = "", label = "", link }) =>
  `<li class="dac-team-stories__card" data-reveal>` +
  (logo && logo.src
    ? `<div class="dac-team-stories__logo"><img src="${logo.src}" alt="${logo.alt || ""}"` +
      (logo.width ? ` width="${logo.width}" height="${logo.height}"` : "") +
      ` loading="lazy" decoding="async"></div>`
    : "") +
  `<h3 class="dac-team-stories__title dac-h3">${nbsp(title)}</h3>` +
  `<p class="dac-team-stories__text">${text}</p>` +
  (value || (link && link.label)
    ? `<div class="dac-team-stories__footer">` +
      (value
        ? `<p class="dac-team-stories__fact"><span class="dac-team-stories__value">${factValue(value)}</span>` +
          (label ? `<span class="dac-team-stories__label">${label}</span>` : "") +
          `</p>`
        : "") +
      (link && link.label
        ? button({ label: link.label, href: link.href || "#", kind: "link", className: "dac-team-stories__link" })
        : "") +
      `</div>`
    : "") +
  `</li>`;

/**
 * Team stories (variant B): teams DAC built, as white cards on the sunken ground
 * (Figma desktop 1107:2377, cards 1151:2828; mobile 1112:2880).
 * Desktop: H2 above, two cards side by side, 6 columns each; the footer (number, label and link)
 * sits at the bottom of the card, the number on the left and the link on the right.
 * Tablet: cards stacked across 8 columns, footer in a row. Mobile: cards stacked, the number
 * (H5) and label above the link.
 *
 * @param {object} props
 * @param {string} [props.title="See two teams we built in Poland"] H2, max 2 lines, no period
 * @param {string} [props.highlight="in Poland"] one phrase of the title in the gradient
 * @param {Array<object>} [props.stories] 2 cards (see teamStory)
 * @param {"sunken"|"light"} [props.ground="sunken"] sunken ground with white cards (Figma) or white ground with sunken cards
 * @param {string} [props.className=""]
 */
export const teamStories = ({
  title = "See two teams we built in Poland",
  highlight = "in Poland",
  stories = TEAM_STORIES,
  ground = "sunken",
  className = "",
} = {}) => {
  const id = `dac-team-stories-title-${++uid}`;
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" ? "dac-section--sunken" : "dac-team-stories--light",
      "dac-team-stories",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead: "", id }) +
    `<ul class="dac-team-stories__list">${stories.map(teamStory).join("")}</ul>` +
    `</div></div></section>`
  );
};
