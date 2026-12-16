import { breadcrumb } from "./breadcrumb.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Molecules/Breadcrumb",
  tags: ["autodocs"],
  render: (args) => breadcrumb(args),
  args: {
    items: [
      { label: "Our solutions – Deep Tech", href: "#" },
      { label: "Custom AI Eye Tracking Software Development" },
    ],
  },
  argTypes: {
    items: { control: "object", description: "Ordered list; the last item is the current page" },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Full-width band above the hero (Figma 918:5107). `<nav aria-label=\"Breadcrumb\">` with an ordered list; the last item has `aria-current=\"page\"`. " +
          "Catalogue module: `breadcrumbs`.",
      },
    },
  },
};

export const Default = {};

export const ThreeLevels = {
  name: "Three levels",
  args: {
    items: [
      { label: "Home", href: "#" },
      { label: "Our solutions – Deep Tech", href: "#" },
      { label: "Custom AI Eye Tracking Software Development" },
    ],
  },
};

export const Tablet = { globals: tablet };

export const Mobile = { globals: mobile };
