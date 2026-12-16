import { devices, DEVICES_MODES } from "./devices.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Devices",
  tags: ["autodocs"],
  render: (args) => devices(args),
  args: {
    title: "",
    mode: "sunken",
    links: false,
  },
  argTypes: {
    items: {
      control: "object",
      description: "`{ label, title, image, alt, href }` per card. 3 cards (or 6) fill the desktop rows.",
    },
    title: { control: "text", description: "Optional H2 above the cards (none in Figma). Empty hides it." },
    mode: { control: "inline-radio", options: DEVICES_MODES, description: "Ground: white cards on sunken (Figma) or sunken cards on white" },
    links: { control: "boolean", description: "Documentation helper: every card becomes a link (lift 2 px and darker outline on hover)" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Row of device cards: a color photo on the left half (4:3, it shows the heatmap, so no grayscale and no overlay), " +
          "an uppercase label and a title on the right half, and the brand particle ornament in the corner. " +
          "Desktop: 3 cards of 4 columns. Tablet: 2 per row. Mobile: 1 per row. " +
          "Variants: `mode` sunken (Figma) or light; optional H2 above; cards with links (whole card clickable, lift 2 px and darker outline on hover). " +
          "Limits: label about 12 characters, title 2 lines (about 30 characters), photos 4:3 with the subject in the centre. " +
          "Figma has no section title here: on a page it sits between Trusted by and Benefits. " +
          "Figma 918:5148 (desktop), 918:5591 (mobile). Catalogue module: `feature-cards` (media card variant).",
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

export const WithLinks = {
  name: "With links",
  args: { links: true },
};

export const WithLinksHover = {
  name: "With links (hover)",
  args: { links: true },
  parameters: { pseudo: { hover: true } },
};

export const Light = {
  args: { mode: "light" },
};
