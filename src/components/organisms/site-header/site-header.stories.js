import { siteHeader } from "./site-header.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Header (WIP)",
  tags: ["autodocs"],
  render: (args) => siteHeader(args),
  args: {
    note: "Work in progress: navigation and mega menu are being designed",
    cta: { label: "Contact us", href: "#contact", kind: "secondary" },
  },
  argTypes: {
    note: { control: "text", description: "Placeholder note; empty hides it" },
    cta: { control: "object", description: "`{ label, href, kind }`, secondary (outline) as in the navbar; null hides it" },
    logoHref: { control: "text", description: "Link of the logo (the home page)" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "**Work in progress. This is a placeholder: do not implement the header from this story.** " +
          "The main menu, the mega menu and the mobile menu are not designed yet. " +
          "The placeholder only reserves the white bar of the navbar (Figma 918:5067 desktop, 918:5552 mobile): " +
          "the logo on the left, the call to action on the right (outline button as in the navbar) and a note in between, below the bar on mobile. " +
          "It has no menu items, no dropdowns, no language switcher and no burger. " +
          "Catalogue module: `site-header`.",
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
