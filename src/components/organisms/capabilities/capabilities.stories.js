import { capabilities, CAPABILITY_ITEMS } from "./capabilities.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Capabilities",
  tags: ["autodocs"],
  render: (args) => capabilities(args),
  args: {
    title: "The main capabilities of our solution",
    lead: "",
    items: CAPABILITY_ITEMS,
    showImages: true,
    ground: "default",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    lead: { control: "text", description: "Optional intro under the title; empty hides it" },
    items: { control: "object", description: "2 to 6 items: `{ title, image, alt }`. Title about 45 characters." },
    showImages: { control: "boolean", description: "Small 4:3 photo before each title" },
    ground: { control: "inline-radio", options: ["default", "sunken"], description: "White or #F6F6F7 section ground" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A short list of what a solution can do, each capability with a small photo. " +
          "Desktop: split heading in columns 1 to 4, ruled list in columns 5 to 12, photo 2 columns wide. " +
          "Tablet: heading above, photo 3 of 8 columns. Mobile: heading above, photo 2 of 4 columns. " +
          "Variants: photos on or off, white or sunken ground. The rows are not links. " +
          "Content limits: 2 to 6 items, item title about 45 characters (2 lines on mobile), photos 4:3. " +
          "Figma 918:5199 (desktop), 918:5636 (mobile). Catalogue module: `feature-cards` (list variant with photos).",
      },
    },
  },
};

export const Default = {};

export const WithoutImages = {
  name: "Without images",
  args: { showImages: false },
};

export const Sunken = {
  args: { ground: "sunken" },
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};
