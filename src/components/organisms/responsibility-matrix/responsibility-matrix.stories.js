import { responsibilityMatrix, MATRIX_STEPS, MATRIX_ROWS, MATRIX_LABELS } from "./responsibility-matrix.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Responsibility matrix",
  tags: ["autodocs"],
  render: (args) => responsibilityMatrix(args),
  args: {
    title: "See who does what at each step",
    highlight: "at each step",
    lead: "You keep the decisions. We carry the employment and the mechanics.",
    steps: MATRIX_STEPS,
    rows: MATRIX_ROWS,
    labels: MATRIX_LABELS,
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, 1 line on desktop, no period" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "Lead in P big; empty hides it" },
    steps: { control: "object", description: "Column names (3 to 5); the header shows them numbered (number aria-hidden)" },
    rows: {
      control: "object",
      description:
        "`{ label, marks: [{ step, span?, who }] }` per row. `step` = column index, `span` = steps covered, `who` = dac | client | both | decision.",
    },
    labels: { control: "object", description: "`{ dac, client, decision, responsibility, note }`: legend, bar and header words" },
    ground: { control: "inline-radio", options: ["sunken", "light"], description: "Section ground (Figma: sunken, white card)" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Who does what at each step of BOT, as a Gantt-style matrix. H2 with one gradient phrase, P big lead, a legend (DAC = gradient bar, Client = outlined bar, Client decision = ink diamond) and one real `<table>`. " +
          "**Desktop**: white card (24 px padding); row label column (25%) and one column per step with 1 px column lines; bars are 24 px high, inset 12 px, and span the steps they cover with `colspan`; " +
          "a DAC + Client pair stacks two bars; decisions are a diamond and the label without a box. The note \"An empty cell means…\" sits next to the legend. " +
          "**Tablet and mobile**: no card; each row is the label and its bars as wrapping chips that show the step (\"DAC · Build–Operate\"); empty cells and the note are hidden; the legend stacks on mobile. " +
          "**Accessibility**: the table keeps ARIA table roles in both layouts. Each bar carries the live page's visually hidden text (\", Scope\", \", Build to Operate\", \", Scope, one-off step\", \", together, Scope\"); " +
          "the step number in the header and the step suffix on mobile are `aria-hidden`, so nothing is read twice. " +
          "**Contrast**: the DAC bars put a 13 px white label on the gradient (3.2 to 3.4:1), as in the approved Figma; Foundations says no small text on the gradient. The colour is not the only cue (filled vs outlined vs diamond, plus the hidden text), but the label itself is below AA: decide before production (open question in the hand-over). " +
          "Limits: 3 to 5 steps, up to about 20 rows, row labels up to 2 lines on desktop. " +
          "Figma 1108:2489 (desktop), 1114:2576 (mobile). Catalogue module: `comparison-table`.",
      },
    },
  },
};

export const Default = {};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};

export const WhiteGround = {
  name: "White ground",
  args: { ground: "light" },
};
