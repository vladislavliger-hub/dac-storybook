import { benefits, BENEFITS_LAYOUTS, BENEFITS_MODES, BENEFITS_ICON_COLORS } from "./benefits.js";
import { devices } from "../devices/devices.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Benefits",
  tags: ["autodocs"],
  render: (args) => benefits(args),
  args: {
    title: "The Best Way to Ensure Full Flexibility and Control Over the Solution is to Build a Dedicated Eye Tracking System",
    layout: "split",
    mode: "sunken",
    iconColor: "blue",
  },
  argTypes: {
    title: { control: "text", description: "H2, no period at the end. Up to 6 lines in the split layout, 2 lines when stacked." },
    items: {
      control: "object",
      description: "`{ icon, title, text }` per tile. `icon` is a Lucide name (Foundations / Icons), `text` one or two paragraphs.",
    },
    layout: { control: "inline-radio", options: BENEFITS_LAYOUTS, description: "split: heading left, 2 per row (Figma). stacked: heading above, 3 per row." },
    mode: { control: "inline-radio", options: BENEFITS_MODES, description: "Ground: white tiles on sunken (Figma) or sunken tiles on white" },
    iconColor: { control: "inline-radio", options: BENEFITS_ICON_COLORS, description: "Icon stroke: Cool Blue (Figma) or the brand gradient" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Section title and a grid of benefit tiles: a 32 px Lucide line icon (2 px stroke), a title (H3 in H5 size) and one or two paragraphs. " +
          "**split** (Figma): heading in columns 1 to 4, tiles 2 per row in columns 5 to 12; an odd last tile spans the row. " +
          "**stacked**: heading above, 3 tiles per row on desktop. Tablet: 2 per row. Mobile: 1 per row. " +
          "Tiles are not interactive, so there is no hover. " +
          "Variants: `layout`, `mode` sunken (Figma) or light, `iconColor` Cool Blue (Figma) or gradient. " +
          "Limits: 2 to 6 tiles, tile title 2 lines, tile text about 350 characters (1 or 2 paragraphs). " +
          "Lucide icons: smartphone, move-3d, layout-grid, chart-column, lock-keyhole. " +
          "After another sunken section (Devices) the top padding collapses, so both read as one band as in Figma. " +
          "Figma 918:5168 (desktop), 918:5610 (mobile). Catalogue module: `feature-cards`.",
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

export const Stacked = {
  name: "Stacked (3 per row)",
  args: { layout: "stacked" },
};

export const GradientIcons = {
  name: "Gradient icons",
  args: { iconColor: "gradient" },
};

export const Light = {
  args: { mode: "light" },
};

export const AfterDevices = {
  name: "After Devices (page context)",
  render: (args) => devices() + benefits(args),
};
