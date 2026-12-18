import {
  featureTiles,
  FEATURE_TILES_IT_BENEFITS,
  FEATURE_TILES_IT_RISKS,
  FEATURE_TILES_TITLE_SIZES,
  FEATURE_TILES_GROUNDS,
} from "./feature-tiles.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Feature tiles",
  tags: ["autodocs"],
  render: (args) => featureTiles(args),
  args: { ...FEATURE_TILES_IT_BENEFITS, highlight: "", ground: "sunken" },
  argTypes: {
    title: { control: "text", description: "H2, no period at the end (a closing colon is fine), 2 to 4 lines in columns 1 to 4" },
    titleSize: {
      control: "inline-radio",
      options: FEATURE_TILES_TITLE_SIZES,
      description: "h2 for a section title; h3 for a long heading sentence (Hidden risks)",
    },
    highlight: { control: "text", description: "Optional: one phrase of the title in the gradient (h2 size only, max one per screen)" },
    lead: { control: "text", description: "P paragraph under the title, about 200 characters; empty hides it" },
    tilesTitle: { control: "text", description: "H4 line above the tiles; empty hides it" },
    items: {
      control: "object",
      description: "2 to 6 tiles `{ icon, title, text }`; `icon` is a Lucide name (Foundations / Icons), `text` is optional (title-only tiles are compact on mobile)",
    },
    ground: {
      control: "inline-radio",
      options: FEATURE_TILES_GROUNDS,
      description: "Sunken ground with white tiles (Figma) or white ground with sunken tiles",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A split section with icon tiles: the heading (and an optional lead) on the left, tiles 2 per row on the right, under an optional H4 group title. " +
          "The tiles are the Benefits tiles (32 px Cool Blue Lucide icon, H5 title, optional text). " +
          "Use it for what a service delivers or what can go wrong; use Benefits when the tiles carry long texts. " +
          "Desktop: heading in columns 1 to 4, tiles in columns 5 to 12. Tablet: heading above, tiles 2 per row. " +
          "Mobile: tiles 1 per row; title-only tiles become a row with the icon left of the title. " +
          "Variants: with text (What you get) or title-only tiles (Hidden risks); H2 or H3 heading size; sunken or white ground. " +
          "Limits: heading 2 to 4 lines in the left column, lead about 200 characters, 2 to 6 tiles, tile title 2 lines, tile text about 120 characters. " +
          "Figma IT Audit 980:4789 / 984:1146 (What you get), 980:4743 / 984:1106 (Hidden risks). Catalogue module: `feature-cards`.",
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

export const TitleOnly = {
  name: "Title-only tiles (Hidden risks)",
  args: { ...FEATURE_TILES_IT_RISKS },
};

export const TitleOnlyMobile = {
  name: "Title-only tiles · Mobile",
  args: { ...FEATURE_TILES_IT_RISKS },
  globals: mobile,
};

export const LightGround = {
  name: "White ground",
  args: { ground: "light" },
};
