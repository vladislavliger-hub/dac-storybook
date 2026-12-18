import { caseStudy, CASE_STUDY_IMAGE, CASE_STUDY_TEXT, TF_CASE_STUDIES } from "./case-study.js";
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
    cases: [],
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
    cases: {
      control: "object",
      description:
        "List variant: 2 or 3 cases `{ eyebrow, title, paragraphs, cta, image }`. A case with an image is a lead row, without one a compact row. " +
        "When set, title is the section H2 and paragraphs, cta, image and showImage are ignored.",
    },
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
          "List variant (`cases`, TensorFlow page, Figma 991:4985 / 993:5237): the H2 across the grid, then cases separated by hairlines. " +
          "A case with a photo is a lead row (text in columns 1 to 5, photo from column 7); a case without one is a compact row (H3 in columns 1 to 5, text from column 7). " +
          "Case titles are H3 (22 px on mobile, H3 size from tablet). On tablet and mobile everything stacks; on mobile the lead photo bleeds to the screen edges and separates the cases. " +
          "Rules: one primary button only; never next to another dark section. " +
          "Content limits: title 2 lines, 1 or 2 paragraphs of about 360 characters, button label about 25 characters. " +
          "Figma 918:5213 (desktop), 918:5648 (mobile); list variant 991:4985 / 993:5237. Catalogue module: `case-study-highlight`.",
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

export const List = {
  name: "List (TensorFlow: lead case and compact row)",
  args: TF_CASE_STUDIES,
};

export const ListTablet = {
  name: "List, tablet",
  args: TF_CASE_STUDIES,
  globals: tablet,
};

export const ListMobile = {
  name: "List, mobile",
  args: TF_CASE_STUDIES,
  globals: mobile,
};
