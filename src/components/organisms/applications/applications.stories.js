import { applications, APPLICATION_ITEMS } from "./applications.js";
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
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 3 lines in the split column, no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "About 160 characters; empty hides it" },
    items: {
      control: "object",
      description: "2, 4 or 6 tiles: `{ icon, title, text }`. Icon is a Lucide name, title 2 lines, text about 220 characters.",
    },
    showIcons: { control: "boolean", description: "32 px Lucide icons with the gradient stroke" },
    ground: {
      control: "inline-radio",
      options: ["sunken", "default"],
      description: "Sunken (#F6F6F7, white tiles) or white (tiles get a hairline outline)",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Shows the fields where a solution is used, as icon tiles. " +
          "Desktop: split heading with a lead in columns 1 to 4, 2 x 2 tiles in columns 5 to 12. Tablet: heading above, 2 tiles per row. Mobile: heading above, 1 tile per row. " +
          "Icons: Lucide with the gradient stroke (heart-pulse, graduation-cap, shopping-cart, shield-check replace the custom Figma icons). " +
          "Variants: sunken ground (default) or white with outlined tiles; icons on or off. Tiles are not links. " +
          "Content limits: 2, 4 or 6 tiles, tile title 2 lines, tile text about 220 characters, lead about 160 characters. " +
          "Figma 918:5225 (desktop), 918:5660 (mobile). Catalogue module: `feature-cards`.",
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
