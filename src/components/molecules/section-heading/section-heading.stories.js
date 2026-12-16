import { sectionHeading } from "./section-heading.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

const tiles = (count = 4) =>
  Array.from({ length: count }, (_, i) => `<div class="sb-placeholder">Content ${i + 1}</div>`).join("");

// Split layout: heading in columns 1 to 4, content in columns 5 to 12 (desktop).
const splitDemo = (args) => `
  <section class="dac-section dac-section--sunken${args.mode === "dark" ? " dac-section--dark" : ""}">
    <div class="dac-container">
      <div class="dac-grid">
        ${sectionHeading(args)}
        <div style="--col-lg: 5 / -1; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--grid-gutter)">
          ${tiles(4)}
        </div>
      </div>
    </div>
  </section>`;

const stackedDemo = (args) => `
  <section class="dac-section${args.mode === "dark" ? " dac-section--dark" : ""}">
    <div class="dac-container">
      <div class="dac-grid">
        ${sectionHeading(args)}
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--grid-gutter)">
          ${tiles(3)}
        </div>
      </div>
    </div>
  </section>`;

export default {
  title: "Molecules/Section heading",
  tags: ["autodocs"],
  render: (args) => (args.layout === "split" ? splitDemo(args) : stackedDemo(args)),
  args: {
    eyebrow: "",
    title: "See a Variety of Applications for Gaze Estimation",
    highlight: "",
    lead: "A custom solution means that you can use a remote real-time eye tracking tool in various contexts. Take a look at some of the solutions.",
    mode: "light",
    layout: "split",
    level: 2,
  },
  argTypes: {
    eyebrow: { control: "text", description: "Empty hides the eyebrow" },
    title: { control: "text", description: "Max 2 lines, no period at the end" },
    highlight: { control: "text", description: "One key phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "Empty hides the lead" },
    mode: { control: "inline-radio", options: ["light", "dark"] },
    layout: { control: "inline-radio", options: ["stacked", "split"] },
    level: { control: "inline-radio", options: [2, 3] },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Title block of a section, placed as a direct child of `.dac-grid`. " +
          "**split**: heading in columns 1 to 4, content from column 5 on desktop (Figma Applications 918:5225, Benefits 918:5168); above the content on tablet and mobile. " +
          "**stacked**: heading above the content, up to 8 columns wide. Grey boxes stand for the section content. Catalogue module: `section-heading`.",
      },
    },
  },
};

export const Split = {};

export const SplitTitleOnly = {
  name: "Split, title only",
  args: {
    title: "The Best Way to Ensure Full Flexibility and Control Over the Solution is to Build a Dedicated Eye Tracking System",
    lead: "",
  },
};

export const Stacked = {
  args: {
    layout: "stacked",
    eyebrow: "Applications",
    title: "See a Variety of Applications for Gaze Estimation",
    highlight: "Gaze Estimation",
  },
};

export const StackedDark = {
  name: "Stacked (dark)",
  args: {
    layout: "stacked",
    mode: "dark",
    eyebrow: "Applications",
    highlight: "Gaze Estimation",
  },
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};
