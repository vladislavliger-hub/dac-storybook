import { caseStudy, CASE_STUDY_IMAGE, CASE_STUDY_TEXT } from "./case-study.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Case study",
  tags: ["autodocs"],
  render: (args) => caseStudy(args),
  args: {
    eyebrow: "Case Study",
    title: "AI Eye Tracker for Mobile Market Research",
    highlight: "",
    paragraphs: CASE_STUDY_TEXT,
    cta: { label: "Read the full case study", href: "#" },
    image: CASE_STUDY_IMAGE,
    showImage: true,
    mode: "dark",
  },
  argTypes: {
    eyebrow: { control: "text", description: "About 32 characters; empty hides it" },
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    paragraphs: { control: "object", description: "1 or 2 paragraphs, about 360 characters each" },
    cta: { control: "object", description: "The only button of the block (primary). Label about 25 characters, starts with a verb." },
    image: { control: "object", description: "`{ src, alt, width, height }`. Shown at its natural ratio, never cropped." },
    showImage: { control: "boolean" },
    mode: { control: "inline-radio", options: ["dark", "light"], description: "Dark panel with the gradient strip, or light on the sunken ground" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Highlights one case study inside a service page: eyebrow, H2, one or two paragraphs and a single primary button, next to a photo. " +
          "Desktop: text in columns 1 to 5, photo from column 7 at its natural ratio, vertically centred. " +
          "Tablet: text in 6 of 8 columns, photo below. Mobile: photo below the text, bleeding to the screen edges and the bottom of the panel. " +
          "Variants: dark (default, ink panel with the 8 px gradient strip) or light (sunken ground, no strip); photo on or off. " +
          "Rules: one primary button only; never next to another dark section. " +
          "Content limits: title 2 lines, 1 or 2 paragraphs of about 360 characters, button label about 25 characters. " +
          "Figma 918:5213 (desktop), 918:5648 (mobile). Catalogue module: `case-study-highlight`.",
      },
    },
  },
};

export const Default = {};

export const Light = {
  args: { mode: "light" },
};

export const WithoutImage = {
  name: "Without image",
  args: { showImage: false },
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};
