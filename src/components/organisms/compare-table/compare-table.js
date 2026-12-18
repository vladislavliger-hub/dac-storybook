import "./compare-table.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { cx, nbsp } from "../../../utils/html.js";

/**
 * Columns of the BOT page comparison (Figma 1108:2311). `span` is the width in columns of the
 * 12-column desktop grid; the spans of one table add up to 12 (Figma: 3 + 3 + 2 + 2 + 2).
 * The first column holds the row headers.
 */
export const COMPARE_MODELS_COLUMNS = [
  { label: "Question", span: 3 },
  { label: "BOT with DAC", span: 3 },
  { label: "Dedicated team", span: 2 },
  { label: "Project outsourcing", span: 2 },
  { label: "Staff augmentation", span: 2 },
];

/** Rows of the comparison: the row header first, then one value per column. */
export const COMPARE_MODELS_ROWS = [
  ["Who owns the team at the end", "You", "The vendor", "The vendor", "The vendor"],
  ["Who employs the people", "DAC, then you", "The vendor", "The vendor", "The vendor"],
  ["Who decides on each hire", "You", "Usually agreed with the vendor", "The vendor", "You pick from vendor profiles"],
  [
    "Who sets the work",
    "You set the backlog. Instructions go through DAC’s Delivery Manager",
    "You and the vendor",
    "The vendor, against a scope",
    "You",
  ],
  ["Who owns the IP", "You, from creation", "Per contract", "Per contract", "Per contract"],
  ["When vendor fees stop", "After transfer", "When the contract ends", "When the project ends", "When the contract ends"],
  ["Fits best", "A long-term team you will own", "Capacity without your own entity", "A defined scope", "Single gaps in your team"],
];

/** Intro paragraphs of the Compare models block. */
export const COMPARE_MODELS_INTRO = [
  "BOT is nearshoring to Poland with a transfer. Your own team does your software development in Poland, and you take the team over at the end. BOT fits when you want your own engineering team in Poland. It fits when you cannot hire enough engineers at home. It also fits when you want to keep the code, the IP and the people.",
  "A dedicated team fits better when you need capacity for a set period. In that case, you do not plan to employ the people yourself. We compare the models with you on the call.",
];

export const COMPARE_TABLE_GROUNDS = ["light", "sunken"];

let uid = 0;

/**
 * The comparison table on its own, for use inside other blocks (Cities uses it with `panel`).
 * One real <table> with ARIA table roles, so it keeps its semantics when CSS turns it into cards:
 * - desktop: rows on the 12-column grid, each cell spans `column.span` columns;
 * - tablet: compact tables (up to 3 columns) keep the columns, sized in proportion to the spans;
 *   wider tables keep the mobile cards (5 columns do not fit 8 tablet columns);
 * - mobile: one card per row: the row header (H5 size), the highlighted answer in a box with a
 *   gradient bar, the other answers as label + value (label and value side by side when there are
 *   two or more of them, stacked when there is one).
 * The highlighted column has the sunken fill and the 4 px gradient strip on its header.
 *
 * @param {object} props
 * @param {Array<{label: string, span?: number}>} [props.columns=COMPARE_MODELS_COLUMNS] first column = row headers
 * @param {string[][]} [props.rows=COMPARE_MODELS_ROWS] row header first, then one value per column
 * @param {number} [props.highlight=1] index of the highlighted column (never 0)
 * @param {boolean} [props.panel=false] white card around the table from tablet up (on a sunken section);
 *   on mobile the card falls away and the highlighted boxes turn white
 * @param {string} [props.labelledBy=""] id of the heading that names the table
 * @param {string} [props.className=""]
 */
export const compareGrid = ({
  columns = COMPARE_MODELS_COLUMNS,
  rows = COMPARE_MODELS_ROWS,
  highlight = 1,
  panel = false,
  labelledBy = "",
  className = "",
} = {}) => {
  const others = columns.length - 2;
  const template = columns.map((column) => `minmax(0, ${column.span || 1}fr)`).join(" ");
  const position = (index) =>
    index === highlight ? "dac-compare-table__cell--hl" : index > highlight ? "dac-compare-table__cell--after" : "";
  const head =
    `<thead class="dac-compare-table__head" role="rowgroup"><tr class="dac-compare-table__row dac-compare-table__row--head" role="row">` +
    columns
      .map(
        (column, index) =>
          `<th class="${cx("dac-compare-table__cell", "dac-compare-table__cell--col", position(index))}" scope="col" role="columnheader" style="--_span: ${column.span || 1}">${column.label}</th>`,
      )
      .join("") +
    `</tr></thead>`;
  const body =
    `<tbody class="dac-compare-table__body" role="rowgroup">` +
    rows
      .map(
        ([header, ...values]) =>
          `<tr class="dac-compare-table__row" role="row">` +
          `<th class="dac-compare-table__cell dac-compare-table__cell--row" scope="row" role="rowheader" style="--_span: ${columns[0].span || 1}">${nbsp(header)}</th>` +
          values
            .map((value, i) => {
              const index = i + 1;
              const column = columns[index] || {};
              return (
                `<td class="${cx("dac-compare-table__cell", position(index))}" role="cell" style="--_span: ${column.span || 1}">` +
                `<span class="dac-compare-table__label" aria-hidden="true">${column.label}</span>` +
                `<span class="dac-compare-table__value">${value}</span>` +
                `</td>`
              );
            })
            .join("") +
          `</tr>`,
      )
      .join("") +
    `</tbody>`;
  return (
    `<div class="${cx(
      "dac-compare-table__frame",
      panel && "dac-compare-table__frame--panel",
      others < 2 && "dac-compare-table__frame--stacked",
      columns.length <= 3 && "dac-compare-table__frame--compact",
      className,
    )}" style="--_template: ${template}" data-reveal>` +
    `<table class="dac-compare-table__table" role="table"${labelledBy ? ` aria-labelledby="${labelledBy}"` : ""}>` +
    head +
    body +
    `</table></div>`
  );
};

/**
 * Compare table: a section that compares the BOT model with other models (Figma desktop 1108:2311,
 * mobile 1112:2940). H2 with one gradient phrase, one or two intro paragraphs (columns 1 to 8),
 * the comparison table across 12 columns and an optional link button under it.
 * Tablet: one card per question (5 columns are too narrow on 8 columns). Mobile: one card per question.
 *
 * @param {object} props
 * @param {string} [props.title="Compare the BOT model: see who owns the team at the end"] H2, no period
 * @param {string} [props.highlight="at the end"] one phrase of the title in the gradient (1 to 3 words)
 * @param {string[]} [props.intro=COMPARE_MODELS_INTRO] 0 to 2 paragraphs under the title
 * @param {Array<{label: string, span?: number}>} [props.columns=COMPARE_MODELS_COLUMNS] desktop spans add up to 12
 * @param {string[][]} [props.rows=COMPARE_MODELS_ROWS] row header first, then one value per column
 * @param {number} [props.highlightColumn=1] index of the highlighted column (never 0)
 * @param {{label: string, href: string}|null} [props.link] link button under the table; null hides it
 * @param {"light"|"sunken"} [props.ground="light"] white section (Figma) or sunken section with the table in a white card
 * @param {string} [props.id] id of the H2; generated when empty
 * @param {string} [props.className=""]
 */
export const compareTable = ({
  title = "Compare the BOT model: see who owns the team at the end",
  highlight = "at the end",
  intro = COMPARE_MODELS_INTRO,
  columns = COMPARE_MODELS_COLUMNS,
  rows = COMPARE_MODELS_ROWS,
  highlightColumn = 1,
  link = { label: "Book a call", href: "#" },
  ground = "light",
  id = "",
  className = "",
} = {}) => {
  const titleId = id || `dac-compare-table-title-${++uid}`;
  const sunken = ground === "sunken";
  return (
    `<section class="${cx("dac-section", sunken && "dac-section--sunken", "dac-compare-table", className)}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-compare-table__intro" data-reveal>` +
    sectionHeading({ title, highlight, lead: "", id: titleId, className: "dac-compare-table__heading" }) +
    (intro && intro.length
      ? `<div class="dac-compare-table__text">${intro.map((text) => `<p>${text}</p>`).join("")}</div>`
      : "") +
    `</div>` +
    compareGrid({ columns, rows, highlight: highlightColumn, panel: sunken, labelledBy: titleId }) +
    (link && link.label
      ? `<div class="dac-compare-table__action">${button({ kind: "link", label: link.label, href: link.href })}</div>`
      : "") +
    `</div></div></section>`
  );
};
