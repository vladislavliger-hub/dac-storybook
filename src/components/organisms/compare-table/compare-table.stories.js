import {
  compareTable,
  compareGrid,
  COMPARE_MODELS_COLUMNS,
  COMPARE_MODELS_ROWS,
  COMPARE_MODELS_INTRO,
  COMPARE_TABLE_GROUNDS,
} from "./compare-table.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Compare table",
  tags: ["autodocs"],
  render: (args) => compareTable(args),
  args: {
    title: "Compare the BOT model: see who owns the team at the end",
    highlight: "at the end",
    intro: COMPARE_MODELS_INTRO,
    columns: COMPARE_MODELS_COLUMNS,
    rows: COMPARE_MODELS_ROWS,
    highlightColumn: 1,
    link: { label: "Book a call", href: "#" },
    ground: "light",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient; max one per screen" },
    intro: { control: "object", description: "0 to 2 paragraphs under the title (columns 1 to 8)" },
    columns: {
      control: "object",
      description: "`{ label, span }` per column. The first column holds the row headers. Desktop spans add up to 12.",
    },
    rows: { control: "object", description: "One array per row: the row header, then one value per column" },
    highlightColumn: {
      control: { type: "number", min: 1, max: 4 },
      description: "Index of the highlighted column (sunken fill, gradient strip; on mobile the boxed answer)",
    },
    link: { control: "object", description: "`{ label, href }` link button under the table; null hides it" },
    ground: {
      control: "inline-radio",
      options: COMPARE_TABLE_GROUNDS,
      description: "White section (Figma) or sunken section with the table in a white card",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Compares DAC's model with the alternatives, one question per row: H2 with one gradient phrase, one or two intro paragraphs, the table and an optional link. " +
          "**Desktop**: intro in columns 1 to 8; every table row sits on the 12-column grid and each column spans its `span` (Figma 3 + 3 + 2 + 2 + 2). " +
          "The highlighted column (BOT with DAC) has the sunken fill, a 4 px gradient strip on its header and P bold text; the other answers are P in Ink Soft. " +
          "**Tablet** (not designed): a table with up to 3 columns keeps its columns, sized in proportion to the spans; wider tables (this one) keep the mobile cards, as 5 columns do not fit 8 tablet columns. " +
          "**Mobile**: one card per question: the question in H5, the highlighted answer in a box with a 2 px gradient bar, the other answers as a small uppercase label and the value (side by side; stacked when there is only one other column). " +
          "It is one real `<table>` with ARIA table roles at every size, so screen readers keep the row and column headers on mobile too; the labels shown on mobile are `aria-hidden`. " +
          "Variants: white ground (Figma) or sunken ground with the table in a white card; link on or off. `compareGrid()` renders the table alone for other blocks (Cities). " +
          "Limits: 3 to 5 columns, up to about 8 rows, cell text about 70 characters. " +
          "Figma 1108:2311 (desktop), 1112:2940 (mobile). Catalogue module: `comparison-table`.",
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

export const SunkenPanel = {
  name: "Sunken ground (table in a card)",
  args: { ground: "sunken" },
};

export const WithoutLink = {
  name: "Without link",
  args: { link: null },
};

export const TableOnly = {
  name: "Table only (compareGrid)",
  render: () =>
    `<div class="dac-section"><div class="dac-container"><div class="dac-grid">${compareGrid()}</div></div></div>`,
  parameters: {
    docs: {
      description: {
        story: "`compareGrid()` without the section, for use inside other blocks. Name it with `labelledBy` (id of a heading).",
      },
    },
  },
};
