import { intro, INTRO_MODES } from "./intro.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Intro",
  tags: ["autodocs"],
  render: (args) => intro(args),
  args: {
    title: "AI Eye Tracking on a Mobile Phone. No Hardware Required!",
    statement:
      "How about instead of building a lab and buying sophisticated equipment, just send your user a link to their phone",
    mode: "light",
  },
  argTypes: {
    title: { control: "text", description: "H2, no period at the end. A non-breaking space is added before the last word." },
    challenge: { control: "object", description: "Paragraphs of the left column. HTML allowed: `<strong>` for 1 to 3 key phrases." },
    solution: { control: "object", description: "Paragraphs of the right column." },
    statement: { control: "text", description: "Closing line in P big (a lead, not a heading), about 120 characters. Empty hides it." },
    mode: { control: "inline-radio", options: INTRO_MODES, description: "Ground of the section" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Opening text block under the hero: the problem (challenge), the answer (solution) and an optional closing statement in P big. " +
          "Desktop: H2 in columns 1 to 4, challenge in columns 5 to 8, solution in columns 9 to 12, statement across columns 5 to 12. " +
          "Tablet: heading above, two text columns. Mobile: everything stacked. " +
          "Variants: `mode` light (default, as in Figma), sunken, dark; statement on or off. " +
          "Limits: title 2 to 3 lines in the 4-column slot (about 60 characters), challenge and solution about 600 characters each, " +
          "bold only on short key phrases, statement about 120 characters. " +
          "The decorative gradient line above the second paragraph was removed after the design review. " +
          "Figma 918:5121 (desktop), 918:5568 (mobile). Catalogue module: `intro-text`.",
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

export const WithoutStatement = {
  name: "Without statement",
  args: { statement: "" },
};

export const Sunken = {
  args: { mode: "sunken" },
};

export const Dark = {
  args: { mode: "dark" },
};
