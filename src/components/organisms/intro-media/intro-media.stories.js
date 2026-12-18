import { introMedia, INTRO_MEDIA_TF } from "./intro-media.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Intro with photo",
  tags: ["autodocs"],
  render: (args) => introMedia(args),
  args: {
    title: INTRO_MEDIA_TF.title,
    highlight: "",
    text: INTRO_MEDIA_TF.text,
    image: INTRO_MEDIA_TF.image,
    ground: "default",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines on desktop, no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    text: { control: "object", description: "P big: a string or 1 to 2 paragraphs, about 250 characters in all" },
    image: {
      control: "object",
      description: "`{ src, alt, width, height }`, src relative to public/img. Natural ratio, never cropped (3:2 works best). null hides it.",
    },
    ground: { control: "inline-radio", options: ["default", "sunken"], description: "White (Figma) or #F6F6F7" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Opens a service page under the hero with one statement and a photo of the team or the product. " +
          "Desktop: H2 and a P big text in columns 1 to 5, vertically centred against the photo in columns 7 to 12. " +
          "Tablet: text in 6 of 8 columns, photo below across the grid. Mobile: H2, text and photo stacked. " +
          "Variants: white (default) or sunken ground; photo on or off (without the photo the text takes 8 columns). " +
          "For a challenge and solution intro use the Intro organism instead. " +
          "Content limits: title 2 lines on desktop, text about 250 characters, one photo with a real alt text. " +
          "Figma 990:4987 (desktop), 993:5144 (mobile), TensorFlow page. Catalogue module: `intro-text` (variant with a photo).",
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

export const WithoutImage = {
  name: "Without photo",
  args: { image: null },
};

export const Sunken = {
  name: "Sunken ground",
  args: { ground: "sunken" },
};
