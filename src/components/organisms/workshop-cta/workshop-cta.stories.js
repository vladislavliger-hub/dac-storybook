import { workshopCta, WORKSHOP_CTA_MODES, WORKSHOP_CTA_IT_CLOUD, WORKSHOP_CTA_IT_SOUNDS_GOOD } from "./workshop-cta.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Workshop CTA",
  tags: ["autodocs"],
  render: (args) => workshopCta(args),
  args: {
    kicker: "",
    title: "Wondering How to Start? Try Our AI Ideation Workshop",
    highlight: "",
    text: "One day of workshop with out experts will help you build a clear roadmap for introducing AI to your plant production. Learn more and book your AI Potential Discovery Workshop.",
    buttonLabel: "Schedule your workshop",
    buttonHref: "#",
    mode: "dark",
    ornament: true,
  },
  argTypes: {
    kicker: { control: "text", description: "Optional P big line above the H2 (\u201cSounds good?\u201d); empty hides it" },
    title: { control: "text", description: "H2, max 2 lines on desktop, no period at the end" },
    highlight: { control: "text", description: "One key phrase of the title (1 to 3 words) in the gradient; max one per screen" },
    text: { control: "text", description: "Short text, about 220 characters; empty hides it" },
    buttonLabel: { control: "text", description: "Primary button, about 25 characters, starts with a verb" },
    buttonHref: { control: "text" },
    mode: {
      control: "inline-radio",
      options: WORKSHOP_CTA_MODES,
      description: "Dark panel (Figma) or sunken light panel (derived, for pages where a dark block is already next to it)",
    },
    ornament: { control: "boolean", description: "DAC ornament in the bottom right corner (desktop, dark mode only)" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Call to action for a workshop or consultation: a panel with the 8 px gradient strip on top, an optional kicker (P big), an H2, a short text and one primary button. " +
          "Place it in the second half of a page. " +
          "Desktop: dark panel on a white section, text in columns 1 to 8, DAC ornament in the bottom right corner. " +
          "Tablet: the same panel across 8 columns, no ornament. Mobile: the panel runs edge to edge and is the section itself. " +
          "Variants: dark (Figma) or light panel; ornament on or off; with a kicker or without the text (IT Audit: `WORKSHOP_CTA_IT_CLOUD`, `WORKSHOP_CTA_IT_SOUNDS_GOOD`). " +
          "Limits: H2 2 lines on desktop, text about 220 characters, exactly one primary button (label about 25 characters). " +
          "Figma 918:5323 (desktop), 918:5744 (mobile); IT Audit 980:4777 / 984:1135 and 983:963 / 986:1032. Catalogue module: `cta-block`.",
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

export const Light = {
  args: { mode: "light" },
};

export const WithoutOrnament = {
  name: "Without ornament",
  args: { ornament: false },
};

export const HeadingOnly = {
  name: "Heading only (IT Audit)",
  args: { ...WORKSHOP_CTA_IT_CLOUD },
};

export const WithKicker = {
  name: "With kicker (IT Audit)",
  args: { ...WORKSHOP_CTA_IT_SOUNDS_GOOD },
};

export const WithKickerMobile = {
  name: "With kicker · Mobile",
  args: { ...WORKSHOP_CTA_IT_SOUNDS_GOOD },
  globals: mobile,
};
