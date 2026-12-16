import { processSteps, PROCESS_STEPS, PROCESS_GROUNDS } from "./process.js";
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
    numbered: true,
    stepLabel: "Step",
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    highlight: { control: "text", description: "One key phrase of the title (1 to 3 words) in the gradient; max one per screen" },
    subtitle: { control: "text", description: "P big line under the title; empty hides it" },
    text: { control: "text", description: "Intro paragraph; empty hides it" },
    steps: { control: "object", description: "`{ icon, title, text }` per step; `icon` is a Lucide name (Foundations / Icons)" },
    numbered: { control: "boolean", description: "Show the “Step 01” labels" },
    stepLabel: { control: "text", description: "Word before the step number" },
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
          "Desktop: intro in columns 1 to 4, cards in columns 5 to 12; inside a card the head takes 3 columns and the text 5. " +
          "Tablet: intro above, cards across 8 columns with the same split. Mobile: intro and cards stacked. " +
          "Variants: sunken ground (Figma) or white ground, step labels on or off. " +
          "Limits: 3 to 6 steps, step title 2 lines, step text about 220 characters. " +
          "Figma 918:5286 (desktop), 918:5715 (mobile). Catalogue module: `process-steps`.",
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
