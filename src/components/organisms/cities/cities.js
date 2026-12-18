import "./cities.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { compareGrid } from "../compare-table/compare-table.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

/** Photo of the Cities block (Figma 1111:2406). */
export const CITIES_PHOTO = {
  src: "cities/dac-office-gdansk.webp",
  alt: "Engineers talking at a meeting table with laptops in the DAC office in Gdańsk",
  caption: "DAC office, Gdańsk",
  width: 1536,
  height: 582,
};

/** Paragraphs under the photo (Figma 1111:2408). */
export const CITIES_TEXT = [
  "We recommend the city that fits your roles and your travel to head office. Sometimes that city is not Gdańsk, our home base. You can build in Warsaw, Kraków, Wrocław, the Tri-City, Poznań, Katowice, Łódź or Szczecin. Your team can start in our Gdańsk office or in a coworking space.",
  "We work with PAIH and the city investor offices and can introduce you.",
];

/** Facts cards, variant G (Figma 1159:2833): a stat, a gradient strip, a title and a text or dated facts. */
export const CITIES_CARDS = [
  {
    stat: { value: "2 of 4", label: "analyses recommended a city other than Gdańsk" },
    title: "Get an honest recommendation, even when it is not Gdańsk",
    text: "We prepared four location analyses for companies from the US, Switzerland and France. Twice the client’s needs pointed to a city other than Gdańsk, our home base.",
    note: "4 analyses, June 2025 to October 2026",
  },
  {
    stat: { value: "223", label: "business-services centres in the Tri-City" },
    title: "Weigh the Tri-City, our home, on dated facts",
    facts: [
      { value: "54%", text: "of the region’s service centres are IT hubs", source: "PAIH Tricity, 2026" },
      { value: "814", text: "Gdańsk Tech graduates in six relevant programmes", source: "Gdańsk Tech, 2024" },
    ],
  },
];

/** Comparison table "web or AI search" vs "DAC adds" (Figma 1111:2439). Spans add up to 12. */
export const CITIES_TABLE = {
  title: "Add first-hand hiring data to your web search",
  columns: [
    { label: "Topic", span: 3 },
    { label: "Web or AI search", span: 4 },
    { label: "DAC adds", span: 5 },
  ],
  rows: [
    ["Talent", "Total IT headcount per city, often from older sources", "The pool for your exact roles and the employers to hire them from"],
    ["Salaries", "Averages from job boards", "Employer cost per role from our own recent offers and hires"],
    ["Travel", "“Good airport”", "Direct flights to your head office by season and frequency"],
    ["Ranking", "The same list for everyone", "Weights set by your priorities, with a date for every figure"],
  ],
  highlight: 2,
};

const card = (item) =>
  `<article class="dac-cities__card" data-reveal>` +
  `<p class="dac-cities__stat"><span class="dac-cities__stat-value">${item.stat.value}</span>` +
  `<span class="dac-cities__stat-label">${item.stat.label}</span></p>` +
  `<span class="dac-cities__strip" aria-hidden="true"></span>` +
  `<h3 class="dac-cities__card-title">${nbsp(item.title)}</h3>` +
  (item.text ? `<p class="dac-cities__card-text">${item.text}</p>` : "") +
  (item.facts && item.facts.length
    ? `<ul class="dac-cities__facts" role="list">` +
      item.facts
        .map(
          (fact) =>
            `<li class="dac-cities__fact"><span class="dac-cities__fact-value">${fact.value}</span>` +
            `<span class="dac-cities__fact-copy"><span class="dac-cities__fact-text">${fact.text}</span>` +
            (fact.source ? `<span class="dac-cities__note">${fact.source}</span>` : "") +
            `</span></li>`,
        )
        .join("") +
      `</ul>`
    : "") +
  (item.note ? `<p class="dac-cities__note">${item.note}</p>` : "") +
  `</article>`;

let uid = 0;

/**
 * Cities: where to build the team (Figma desktop 1111:2401, mobile 1115:2537). On the sunken ground:
 * H2 with a gradient phrase and a P big lead; a wide office photo with a caption; two paragraphs;
 * two facts cards (variant G: stat, 2 px gradient strip, H3 in H4 size, text or dated facts, both white);
 * an H3 (H4 size) and the comparison table (compareGrid in a white card, "DAC adds" highlighted).
 * - Desktop: photo across 12 columns (1536 x 582 ratio, no radius), text in columns 1 to 8,
 *   cards 6 columns each, table on the 12-column grid (3 + 4 + 5).
 * - Tablet: cards stacked; table keeps its columns.
 * - Mobile: everything stacked; the table becomes topic cards (label above the web value, "DAC adds" box).
 *
 * @param {object} props
 * @param {string} [props.title="Choose the city with the pool for your roles"] H2, no period
 * @param {string} [props.highlight="for your roles"] one phrase of the title in the gradient
 * @param {string} [props.lead="See eight cities, our location analyses and what we add to a web or AI search."] P big; empty hides it
 * @param {{src: string, alt: string, caption?: string, width?: number, height?: number}|null} [props.photo=CITIES_PHOTO] `src` for asset(); null hides it
 * @param {string[]} [props.text=CITIES_TEXT] paragraphs under the photo
 * @param {Array<{stat: {value: string, label: string}, title: string, text?: string, facts?: Array<{value: string, text: string, source?: string}>, note?: string}>} [props.cards=CITIES_CARDS] 0 to 2 cards
 * @param {{title: string, columns: Array<{label: string, span?: number}>, rows: string[][], highlight?: number}|null} [props.table=CITIES_TABLE] null hides it
 * @param {string} [props.id] id of the H2; generated when empty
 * @param {string} [props.className=""]
 */
export const cities = ({
  title = "Choose the city with the pool for your roles",
  highlight = "for your roles",
  lead = "See eight cities, our location analyses and what we add to a web or AI search.",
  photo = CITIES_PHOTO,
  text = CITIES_TEXT,
  cards = CITIES_CARDS,
  table = CITIES_TABLE,
  id = "",
  className = "",
} = {}) => {
  const titleId = id || `dac-cities-title-${++uid}`;
  const tableId = `${titleId}-table`;
  return (
    `<section class="${cx("dac-section", "dac-section--sunken", "dac-cities", className)}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead, id: titleId, className: "dac-cities__heading" }) +
    (photo
      ? `<figure class="dac-cities__photo" data-reveal>` +
        `<img src="${asset(photo.src)}" alt="${photo.alt}"` +
        (photo.width ? ` width="${photo.width}" height="${photo.height}"` : "") +
        ` loading="lazy" decoding="async">` +
        (photo.caption ? `<figcaption class="dac-cities__note">${photo.caption}</figcaption>` : "") +
        `</figure>`
      : "") +
    (text && text.length ? `<div class="dac-cities__text" data-reveal>${text.map((p) => `<p>${p}</p>`).join("")}</div>` : "") +
    (cards && cards.length ? `<div class="dac-cities__cards">${cards.map(card).join("")}</div>` : "") +
    (table
      ? `<h3 class="dac-cities__subtitle" id="${tableId}">${nbsp(table.title)}</h3>` +
        compareGrid({
          columns: table.columns,
          rows: table.rows,
          highlight: table.highlight ?? 2,
          panel: true,
          labelledBy: tableId,
          className: "dac-cities__table",
        })
      : "") +
    `</div></div></section>`
  );
};
