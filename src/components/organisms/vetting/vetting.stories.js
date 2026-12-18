import { vetting, VETTING_STEPS, VETTING_TIMING, VETTING_NOTE } from "./vetting.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Vetting",
  tags: ["autodocs"],
  render: (args) => vetting(args),
  args: {
    title: "Interview only candidates who passed a hands‑on check",
    highlight: "hands‑on check",
    lead: "Every candidate goes through six steps:",
    steps: VETTING_STEPS,
    stepLabel: "Step",
    timing: VETTING_TIMING,
    note: VETTING_NOTE,
    ground: "light",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "Lead in P big; empty hides it" },
    steps: { control: "object", description: "3 to 6 steps (ordered list), about 80 characters each. The last step is the client's and is emphasised (ink panel)." },
    stepLabel: { control: "text", description: "Label before the step number" },
    timing: { control: "object", description: "`{ title, milestones: [{ when, what }], note }`, 3 milestones; null hides the column" },
    note: { control: "object", description: "`{ title, text }`, the AI setup note; null hides it" },
    ground: { control: "inline-radio", options: ["light", "sunken"], description: "Section ground (Figma: light)" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "How DAC vets candidates and how long hiring takes. H2 with one gradient phrase and a P big lead; the steps as an ordered list of flat tiles (label `Step N` and a sentence); " +
          "the last step, the client's own interview and decision, is an ink panel with white bold text. Under a hairline: the timing column (H3 in H4 size, three milestones on a track, a caption with the source) and the AI setup note (H3 in H4 size, paragraph). " +
          "**Desktop**: steps 3 per row (4 columns each); timing and note side by side (6 columns each); milestones in a row on a horizontal track (10 px dots, 2 px line, the last dot in the brand gradient). " +
          "**Tablet** (not designed): steps 2 per row; timing and note stacked; milestones still in a row. " +
          "**Mobile**: steps stacked (20 px padding); milestones as a vertical timeline. " +
          "The title uses a non-breaking hyphen (U+2011) in \"hands‑on\", as Figma, so the word never breaks. " +
          "Variants: timing or note off, sunken ground. Limits: 3 to 6 steps; 3 milestones of 2 short lines. " +
          "Figma 1125:3431 (desktop), 1125:3485 (mobile). Catalogue module: `process-steps`.",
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

export const StepsOnly = {
  name: "Steps only",
  args: { timing: null, note: null },
};
