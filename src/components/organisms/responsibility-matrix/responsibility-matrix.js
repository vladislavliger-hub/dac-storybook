import "./responsibility-matrix.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { cx, nbsp } from "../../../utils/html.js";

/** The five BOT steps, the matrix columns (Figma 1108:2489). */
export const MATRIX_STEPS = ["Scope", "Build", "Operate", "Transfer", "Own"];

/**
 * Rows of the BOT matrix. `marks` place a bar in a step (`step` = index in MATRIX_STEPS, `span` = number
 * of steps it covers). `who`: "dac" (gradient bar), "client" (outlined bar), "both" (DAC and Client
 * bars together) or "decision" (diamond + Client, a one-off client decision).
 */
export const MATRIX_ROWS = [
  { label: "Goals and code access under NDA", marks: [{ step: 0, who: "decision" }] },
  { label: "Code review and team design", marks: [{ step: 0, who: "dac" }] },
  { label: "City comparison and location advice", marks: [{ step: 0, who: "both" }] },
  { label: "Roles and salary bands", marks: [{ step: 1, who: "decision" }] },
  { label: "Sourcing and technical verification", marks: [{ step: 1, span: 2, who: "dac" }] },
  { label: "Decision on every hire", marks: [{ step: 1, who: "decision" }, { step: 2, who: "decision" }] },
  { label: "Legal employer, payroll, HR, benefits", marks: [{ step: 1, span: 2, who: "dac" }, { step: 4, who: "client" }] },
  { label: "Ownership of the work product (IP)", marks: [{ step: 1, span: 4, who: "client" }] },
  { label: "Work instructions, through the Delivery Manager", marks: [{ step: 2, who: "dac" }] },
  { label: "Ramp-up, quality, retention", marks: [{ step: 2, who: "dac" }] },
  { label: "Monthly open-book report", marks: [{ step: 2, who: "dac" }] },
  { label: "Polish entity for the transfer", marks: [{ step: 2, span: 2, who: "client" }] },
  { label: "Product direction, backlog, acceptance", marks: [{ step: 2, who: "client" }, { step: 4, who: "client" }] },
  { label: "Written notice and choice of who transfers", marks: [{ step: 3, who: "decision" }] },
  { label: "Consent process and handover", marks: [{ step: 3, who: "dac" }] },
  { label: "Replacement if a transferred person resigns in the agreed period", marks: [{ step: 4, who: "dac" }] },
  { label: "Support after transfer, on request", marks: [{ step: 4, who: "dac" }] },
];

/** Visible words of the matrix (legend, bars, header, note). */
export const MATRIX_LABELS = {
  dac: "DAC",
  client: "Client",
  decision: "Client decision",
  responsibility: "Responsibility",
  note: "An empty cell means the row does not apply at that step.",
};

/*
 * Screen-reader texts, as on the live page: ", Scope", ", Build to Operate", ", Scope, one-off step",
 * ", together, Scope". The visible step suffix shown on mobile (" · Build–Operate") is aria-hidden.
 */
const range = (steps, mark, joiner) => {
  const from = steps[mark.step];
  const to = steps[mark.step + (mark.span || 1) - 1];
  return mark.span > 1 ? `${from}${joiner}${to}` : from;
};

const srText = (text) => `<span class="dac-visually-hidden">${text}</span>`;
const when = (text) => `<span class="dac-matrix__when" aria-hidden="true"> · ${text}</span>`;

const bar = (who, label, suffix = "", sr = "") =>
  `<span class="${cx("dac-matrix__bar", `dac-matrix__bar--${who}`)}">` +
  (who === "decision" ? `<span class="dac-matrix__diamond" aria-hidden="true"></span>` : "") +
  `<span class="dac-matrix__who">${label}${suffix}</span>` +
  sr +
  `</span>`;

const markHtml = (mark, steps, labels) => {
  const visible = range(steps, mark, "–");
  const spoken = range(steps, mark, " to ");
  if (mark.who === "both") {
    return (
      `<span class="dac-matrix__pair">` +
      bar("dac", labels.dac, when(visible)) +
      bar("client", labels.client, when(visible)) +
      srText(`, together, ${spoken}`) +
      `</span>`
    );
  }
  if (mark.who === "decision") {
    return bar("decision", labels.client, when(visible), srText(`, ${spoken}, one-off step`));
  }
  return bar(mark.who, mark.who === "dac" ? labels.dac : labels.client, when(visible), srText(`, ${spoken}`));
};

const rowHtml = (row, steps, labels) => {
  let cells = "";
  let index = 0;
  const marks = [...row.marks].sort((a, b) => a.step - b.step);
  marks.forEach((mark) => {
    while (index < mark.step) {
      cells += `<td class="dac-matrix__cell" role="cell"></td>`;
      index += 1;
    }
    const span = mark.span || 1;
    cells +=
      `<td class="dac-matrix__cell" role="cell"${span > 1 ? ` colspan="${span}"` : ""}>` + markHtml(mark, steps, labels) + `</td>`;
    index += span;
  });
  while (index < steps.length) {
    cells += `<td class="dac-matrix__cell" role="cell"></td>`;
    index += 1;
  }
  return (
    `<tr class="dac-matrix__row" role="row">` +
    `<th class="dac-matrix__label" scope="row" role="rowheader">${row.label}</th>` +
    cells +
    `</tr>`
  );
};

let uid = 0;

/**
 * Responsibility matrix: who does what at each BOT step, as a Gantt-style table
 * (Figma desktop 1108:2489, mobile 1114:2576). H2 with a gradient phrase, lead, legend
 * (DAC = gradient bar, Client = outlined bar, Client decision = diamond) and the table.
 * One real <table> (with ARIA table roles so the semantics survive the CSS layout change):
 * - desktop: white card; a row label column and one column per step; bars span the steps they cover
 *   (colspan), inset 12 px in the cells; header "1 Scope" with the number aria-hidden;
 * - tablet and mobile: a list of rows: the label, then the bars as wrapping chips with the step
 *   visible (" · Build–Operate", aria-hidden); empty cells and the "empty cell" note are hidden.
 * Each bar carries the live page's visually hidden text (", Build to Operate", ", Scope, one-off step",
 * ", together, Scope"), so a screen reader hears "DAC, Build to Operate" in every layout.
 *
 * @param {object} props
 * @param {string} [props.title="See who does what at each step"] H2, no period
 * @param {string} [props.highlight="at each step"] one phrase of the title in the gradient
 * @param {string} [props.lead="You keep the decisions. We carry the employment and the mechanics."] P big; empty hides it
 * @param {string[]} [props.steps=MATRIX_STEPS] column names, 3 to 5
 * @param {Array<{label: string, marks: Array<{step: number, span?: number, who: "dac"|"client"|"both"|"decision"}>}>} [props.rows=MATRIX_ROWS]
 * @param {{dac: string, client: string, decision: string, responsibility: string, note: string}} [props.labels=MATRIX_LABELS]
 * @param {"sunken"|"light"} [props.ground="sunken"] sunken (Figma) or white section; the card is white on sunken, sunken on white
 * @param {string} [props.id] id of the H2; generated when empty
 * @param {string} [props.className=""]
 */
export const responsibilityMatrix = ({
  title = "See who does what at each step",
  highlight = "at each step",
  lead = "You keep the decisions. We carry the employment and the mechanics.",
  steps = MATRIX_STEPS,
  rows = MATRIX_ROWS,
  labels = MATRIX_LABELS,
  ground = "sunken",
  id = "",
  className = "",
} = {}) => {
  const titleId = id || `dac-matrix-title-${++uid}`;
  const legend =
    `<div class="dac-matrix__legend" data-reveal>` +
    `<ul class="dac-matrix__keys" role="list">` +
    `<li class="dac-matrix__key"><span class="dac-matrix__swatch dac-matrix__swatch--dac" aria-hidden="true"></span>${labels.dac}</li>` +
    `<li class="dac-matrix__key"><span class="dac-matrix__swatch dac-matrix__swatch--client" aria-hidden="true"></span>${labels.client}</li>` +
    `<li class="dac-matrix__key"><span class="dac-matrix__diamond" aria-hidden="true"></span>${labels.decision}</li>` +
    `</ul>` +
    (labels.note ? `<p class="dac-matrix__note">${labels.note}</p>` : "") +
    `</div>`;
  const head =
    `<thead class="dac-matrix__head" role="rowgroup"><tr class="dac-matrix__row dac-matrix__row--head" role="row">` +
    `<th class="dac-matrix__col" scope="col" role="columnheader">${labels.responsibility}</th>` +
    steps
      .map(
        (step, index) =>
          `<th class="dac-matrix__col" scope="col" role="columnheader"><span class="dac-matrix__num" aria-hidden="true">${index + 1}</span>${step}</th>`,
      )
      .join("") +
    `</tr></thead>`;
  return (
    `<section class="${cx("dac-section", ground === "sunken" && "dac-section--sunken", "dac-matrix", className)}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead, id: titleId, className: "dac-matrix__heading" }) +
    legend +
    `<div class="dac-matrix__card" data-reveal>` +
    `<table class="dac-matrix__table" role="table" aria-labelledby="${titleId}" style="--_steps: ${steps.length}">` +
    head +
    `<tbody class="dac-matrix__body" role="rowgroup">` +
    rows.map((row) => rowHtml({ ...row, label: nbsp(row.label) }, steps, labels)).join("") +
    `</tbody></table></div>` +
    `</div></div></section>`
  );
};
