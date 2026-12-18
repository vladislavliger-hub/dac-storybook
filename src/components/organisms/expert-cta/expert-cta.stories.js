import { expertCta, EXPERT_CTA_GROUNDS } from "./expert-cta.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Expert CTA",
  tags: ["autodocs"],
  render: (args) => expertCta(args),
  args: {
    name: "Bartosz Malinowski",
    role: "Client Advisor",
    title: "Lower risks and cut costs today",
    text: "",
    buttonLabel: "Book your audit",
    buttonHref: "#contact",
    photo: "expert-cta/bartosz-malinowski.webp",
    photoAlt: "Portrait of Bartosz Malinowski",
    ground: "default",
    ornament: true,
  },
  argTypes: {
    name: { control: "text", description: "Shown uppercase in the eyebrow line" },
    role: { control: "text", description: "Joined to the name with “ · ”; together about 40 characters" },
    title: { control: "text", description: "H2 in H3 size, 1 line on desktop, no period at the end" },
    text: { control: "text", description: "Optional body text under the title, about 120 characters; empty hides it" },
    buttonLabel: { control: "text", description: "Primary button, about 25 characters, starts with a verb" },
    buttonHref: { control: "text" },
    photo: { control: "text", description: "Path for asset(); empty hides the portrait" },
    photoAlt: { control: "text" },
    ground: {
      control: "inline-radio",
      options: EXPERT_CTA_GROUNDS,
      description: "White section with a #F6F6F7 card (Figma) or sunken section with a white card",
    },
    ornament: { control: "boolean", description: "DAC ornament clipped in the bottom right corner of the card" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A short call to action signed by a person: portrait, name and role as one eyebrow line, an H2 in H3 size, an optional short text and one primary button, " +
          "in a card with the DAC ornament clipped in the bottom right corner. Use it for a short personal call to action (IT Audit without text, TensorFlow with one line of text). " +
          "Desktop: portrait in columns 1 to 2 at the full card height, text from column 3. Tablet: the same on 8 columns. " +
          "Mobile: square portrait in columns 1 to 2 with the name next to it, title and button below. " +
          "Variants: white or sunken ground; with or without text; ornament on or off; without a portrait. " +
          "Limits: name and role about 40 characters, title 1 line on desktop (about 45 characters), one primary button. " +
          "The portrait has no tint. Figma IT Audit 980:4824 (desktop), 984:1176 (mobile); TensorFlow 990:5023 / 993:5177. Catalogue module: `expert-quote` (CTA variant).",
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

export const Sunken = {
  args: { ground: "sunken" },
};

export const WithoutOrnament = {
  name: "Without ornament",
  args: { ornament: false },
};

export const WithoutPhoto = {
  name: "Without portrait",
  args: { photo: "" },
};

export const WithText = {
  name: "With text (TensorFlow)",
  args: {
    role: "Senior Business Development Manager",
    title: "Let’s talk about your idea!",
    text: "Book a FREE intro call to learn more and see how we can help you build your gaze estimation system.",
    buttonLabel: "Contact us",
    id: "expert-cta-tf-title",
  },
};

export const WithTextMobile = {
  name: "With text (TensorFlow) · Mobile",
  args: WithText.args,
  globals: mobile,
};
