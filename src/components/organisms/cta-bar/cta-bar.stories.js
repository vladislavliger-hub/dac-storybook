import { ctaBar, CTA_BAR_MODES, CTA_BAR_IT, CTA_BAR_POC, CTA_BAR_BOT } from "./cta-bar.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/CTA bar",
  tags: ["autodocs"],
  render: (args) => ctaBar(args),
  args: { ...CTA_BAR_IT },
  argTypes: {
    text: { control: "text", description: "One sentence in P big, about 90 characters (2 lines on mobile)" },
    buttonLabel: { control: "text", description: "Secondary button, about 25 characters, starts with a verb" },
    buttonHref: { control: "text" },
    mode: {
      control: "inline-radio",
      options: CTA_BAR_MODES,
      description:
        "light: #F6F6F7 bar on a white section (Figma). sunken: white bar on the sunken ground (derived). dark: ink bar (derived)",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A slim call to action between two sections: one line of P big text and a secondary button that points to a related offer " +
          "(a 1 h assessment, a service page, another engagement model). Lighter than the Workshop CTA: use it when the main action of the page is elsewhere. " +
          "Desktop and tablet: the bar spans the content width, text on the left, button on the right. Mobile: text above the button. " +
          "The section keeps 48 px above and below at every breakpoint. " +
          "Variants: light (Figma, the same on the IT Audit, PoC and BOT pages), sunken (white bar, for a sunken neighbourhood), dark (ink bar). " +
          "Limits: one sentence of about 90 characters, one secondary button (label about 25 characters). " +
          "Page presets: `CTA_BAR_IT`, `CTA_BAR_POC`, `CTA_BAR_BOT`. " +
          "Figma IT 983:1030 / 986:1070, PoC 995:5421 / 998:5537, BOT 1112:2524 / 1115:2739. Catalogue module: `cta-block` (bar variant).",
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

export const ProofOfConcept = {
  name: "PoC page",
  args: { ...CTA_BAR_POC },
};

export const BuildOperateTransfer = {
  name: "BOT page",
  args: { ...CTA_BAR_BOT },
};

export const Sunken = {
  args: { mode: "sunken" },
};

export const Dark = {
  args: { mode: "dark" },
};
