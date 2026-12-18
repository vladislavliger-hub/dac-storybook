import { processSteps, PROCESS_STEPS, PROCESS_GROUNDS, PROCESS_LAYOUTS, PROCESS_IT } from "./process.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Process",
  tags: ["autodocs"],
  render: (args) => processSteps(args),
  args: {
    title: "From Concept to Solution",
    highlight: "",
    subtitle: "DAC.digital’s Approach to Building an AI Eye Tracking Software",
    text: "DAC.digital follows a proven AI development methodology that takes projects from initial concept to full deployment, so you can achieve both technical rigor and user-centered design.",
    steps: PROCESS_STEPS,
    layout: "split",
    numbered: true,
    stepLabel: "Step",
    padNumbers: true,
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    highlight: { control: "text", description: "One key phrase of the title (1 to 3 words) in the gradient; max one per screen" },
    subtitle: { control: "text", description: "P big line under the title; empty hides it" },
    text: { control: "text", description: "Intro paragraph; empty hides it" },
    steps: {
      control: "object",
      description:
        "`{ icon, title, text, image, listTitle, list, items }` per step. `icon` is a Lucide name (Foundations / Icons); `text` is a paragraph or an array; " +
        "`image` an illustration under the title; `listTitle` and `list` a bold line and bullet points; `items` sub-items `{ image, title, text }`",
    },
    layout: {
      control: "inline-radio",
      options: PROCESS_LAYOUTS,
      description: "split: intro left, cards right (Eye Tracking). wide: title above, cards across 12 columns for rich step content (IT Audit)",
    },
    numbered: { control: "boolean", description: "Show the “Step 01” labels" },
    stepLabel: { control: "text", description: "Word before the step number" },
    padNumbers: { control: "boolean", description: "“Step 01” (on) or “Step 1” (off, IT Audit)" },
    ground: {
      control: "inline-radio",
      options: PROCESS_GROUNDS,
      description: "Sunken ground with white cards (Figma) or white ground with sunken cards",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "How a project runs, as numbered steps: a title, a P big subtitle and an intro paragraph, then one card per step " +
          "(Cool Blue Lucide icon, “Step 01” label, H3 title, description). The cards are not links. " +
          "**split** (Eye Tracking): desktop intro in columns 1 to 4, cards in columns 5 to 12, inside a card the head takes 3 columns and the text 5; " +
          "tablet intro above, cards across 8 columns with the same split. " +
          "**wide** (IT Audit): title above in columns 1 to 8, cards across 12 columns; the head (with an optional illustration) takes 4 columns and the body 8. " +
          "The body can hold several paragraphs, a bold list title with bullet points, and sub-items with their own illustration in the first 2 body columns. " +
          "Tablet: the head sits above the body, sub-items keep the illustration beside the text. Mobile: intro and cards stacked, illustrations 160 px wide above the text. " +
          "Variants: split or wide; sunken ground (Figma) or white ground; step labels on or off, “Step 01” or “Step 1”. " +
          "Limits: 3 to 6 steps, step title 2 lines, paragraphs about 220 characters, list points one line where possible, up to 5 sub-items. " +
          "Figma 918:5286 / 918:5715 (split), IT Audit 981:1062 / 986:963 (wide). Catalogue module: `process-steps`.",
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

export const LightGround = {
  name: "White ground",
  args: { ground: "light" },
};

export const WithoutNumbers = {
  name: "Without step labels",
  args: { numbered: false },
};

export const Wide = {
  name: "Wide (IT Audit)",
  args: { ...PROCESS_IT },
};

export const WideTablet = {
  name: "Wide · Tablet",
  args: { ...PROCESS_IT },
  globals: tablet,
};

export const WideMobile = {
  name: "Wide · Mobile",
  args: { ...PROCESS_IT },
  globals: mobile,
};
