import {
  applications,
  APPLICATION_ITEMS,
  TF_SERVICES,
  TF_INDUSTRIES,
  TF_USE_CASES,
  TF_WHY,
  POC_WHY,
  POC_WHAT_WE_DO,
  POC_SERVICES,
} from "./applications.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Applications",
  tags: ["autodocs"],
  render: (args) => applications(args),
  args: {
    title: "See a Variety of Applications for Gaze Estimation",
    highlight: "",
    lead: "A custom solution means that you can use a remote real-time eye tracking tool in various contexts. Take a look at some of the solutions.",
    items: APPLICATION_ITEMS,
    showIcons: true,
    iconColor: "gradient",
    ground: "sunken",
    layout: "split",
    columns: 2,
    titleSize: "h2",
    image: null,
  },
  argTypes: {
    title: { control: "text", description: "H2, max 3 lines in the split column (4 at H3 size), no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "About 160 characters; empty hides it" },
    items: {
      control: "object",
      description:
        "2 to 7 tiles: `{ icon, title, text, listTitle, list, tag, link }`, all optional but one of title or text. " +
        "Icon: Lucide name. Title: 2 lines. Text: a string or an array of paragraphs, about 220 characters each. " +
        "listTitle: P bold line above `list` (2 to 4 short bullets). tag: caption under the title. link: `{ label, href }`.",
    },
    showIcons: { control: "boolean", description: "32 px Lucide icons" },
    iconColor: {
      control: "inline-radio",
      options: ["gradient", "blue"],
      description: "Gradient stroke (Eye Tracking) or Cool Blue (TensorFlow, PoC)",
    },
    ground: {
      control: "inline-radio",
      options: ["sunken", "light", "default"],
      description: "sunken: #F6F6F7 with white tiles; light: white with #F6F6F7 tiles; default: white with outlined white tiles",
    },
    layout: {
      control: "inline-radio",
      options: ["split", "stacked"],
      description: "Split: heading in columns 1 to 4, tiles in 5 to 12. Stacked: heading above, tiles across 12 columns",
    },
    columns: {
      control: "inline-radio",
      options: [2, 3],
      description: "Tiles per row on desktop; 3 only with the stacked layout",
    },
    titleSize: {
      control: "inline-radio",
      options: ["h2", "h3"],
      description: "h3: the heading at H3 size on desktop (Figma 28 px for long split headings); stays an H2 element",
    },
    image: {
      control: "object",
      description: "Optional photo above the heading across the grid: `{ src, alt, width, height }`, src relative to public/img",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Feature tiles: the fields where a solution is used, services, reasons to choose DAC.digital. " +
          "Desktop: split heading in columns 1 to 4 with tiles 2 per row in columns 5 to 12, or a stacked heading with tiles across the 12 columns, 2 or 3 per row. " +
          "A last tile alone in its row spans the row. Tablet: heading above, 2 tiles per row. Mobile: heading above, 1 tile per row. " +
          "Tile: optional 32 px Lucide icon (gradient or Cool Blue), H3 at H5 size, text, optional list title and bulleted list, caption tag and link. Tiles themselves are not links. " +
          "Variants: grounds sunken (white tiles), light (#F6F6F7 tiles on white) and default (outlined white tiles); split or stacked; 2 or 3 per row; heading at H2 or H3 size on desktop; optional photo above the heading. " +
          "Content limits: 2 to 7 tiles, tile title 2 lines, text about 220 characters per paragraph, lists 2 to 4 items, lead about 160 characters. " +
          "Figma: Eye Tracking 918:5225 / 918:5660; TensorFlow Services 990:5035 / 993:5191, Industries 991:5010 / 994:5143, Use cases 992:5009 / 994:5181, Why DAC.digital 992:5090 / 994:5247; " +
          "PoC Why start with PoC 995:5300 / 998:5444, What we do 995:5381 / 998:5508, Services offered 997:5389 / 998:5561. Catalogue module: `feature-cards`.",
      },
    },
  },
};

export const Default = {};

export const WhiteGround = {
  name: "White ground",
  args: { ground: "default" },
};

export const WithoutIcons = {
  name: "Without icons",
  args: { showIcons: false },
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};

export const ServicesWithLists = {
  name: "Stacked with lists (TensorFlow services)",
  args: { ...TF_SERVICES, lead: "" },
};

export const Industries = {
  name: "Split, H3 heading, spanning last tile (TensorFlow industries)",
  args: TF_INDUSTRIES,
};

export const UseCases = {
  name: "Three per row on white (TensorFlow use cases)",
  args: { ...TF_USE_CASES, lead: "" },
};

export const UseCasesMobile = {
  name: "Three per row on white, mobile",
  args: { ...TF_USE_CASES, lead: "" },
  globals: mobile,
};

export const WhyDac = {
  name: "Why DAC.digital (TensorFlow)",
  args: TF_WHY,
};

export const IconAndText = {
  name: "Icon and text only (PoC why)",
  args: POC_WHY,
};

export const WithPhoto = {
  name: "Photo above the heading (PoC what we do)",
  args: POC_WHAT_WE_DO,
};

export const WithPhotoMobile = {
  name: "Photo above the heading, mobile",
  args: POC_WHAT_WE_DO,
  globals: mobile,
};

export const WithTags = {
  name: "Titles with tags (PoC services)",
  args: POC_SERVICES,
};
