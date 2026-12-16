import { awards, AWARDS } from "./awards.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Awards",
  tags: ["autodocs"],
  render: (args) => awards(args),
  args: {
    items: AWARDS,
    title: "Awards",
    divider: true,
  },
  argTypes: {
    items: {
      control: "object",
      description:
        "`{ logo, width, height, title, issuer }` per award; `logo` is a path in `public/img/` (decorative, the issuer caption names it)",
    },
    title: { control: "text", description: "H2 for screen readers; visually hidden (the design shows no heading)" },
    divider: {
      control: "boolean",
      description:
        "Hairline above the awards on tablet and desktop. After a white section the block joins it without extra top padding. Mobile has no hairline (Figma).",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Awards and rankings: issuer logo (36 px high), award name in bold and the issuer as a caption, under a hairline. " +
          "Desktop: 5 equal columns from the first to the last grid line. Tablet and mobile: 2 per row. " +
          "Variants: hairline on or off (tablet and desktop; mobile never shows it, as in Figma). " +
          "Limits: up to 5 awards, award name 2 to 3 lines (about 55 characters), issuer one line. White ground only. The H2 is visually hidden. " +
          "Figma 918:5332 (desktop), 918:5752 (mobile). Catalogue module: `awards-strip`.",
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

export const WithoutDivider = {
  name: "Without divider",
  args: { divider: false },
};
