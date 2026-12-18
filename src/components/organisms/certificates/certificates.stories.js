import { certificates, CERTIFICATES } from "./certificates.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Certificates",
  tags: ["autodocs"],
  render: (args) => certificates(args),
  args: {
    items: CERTIFICATES,
    title: "Certificates",
    showTitle: false,
    divider: true,
  },
  argTypes: {
    items: {
      control: "object",
      description: "`{ src, alt, width, height }` per badge; `src` is a path in `public/img/`, `alt` repeats the text on the badge",
    },
    title: { control: "text", description: "H2 text. Visually hidden unless `showTitle` (the Eye Tracking design shows no heading)." },
    showTitle: { control: "boolean", description: "Show the H2 in H4 size between the hairline and the badges (BOT page: \"Our certifications\")" },
    divider: {
      control: "boolean",
      description: "Hairline above the badges. After a white section the block joins it without extra top padding.",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Certificate and partner badges (Claude partner, ISO, Clutch) under a hairline, as proof of quality in the second half of a service page. " +
          "Desktop and tablet: one row spread from the first to the last column, badges 96 px wide at their natural height. " +
          "Mobile: 3 per row, each badge in a 96 × 96 box (`object-fit: contain`). " +
          "Variants: hairline on or off; with the hairline the block follows a white section without extra top padding (as under the Team section). " +
          "Title: visually hidden by default; `showTitle` shows it as an H2 in H4 size, with the same gap under it as under the hairline (48 desktop, 32 tablet, 24 mobile; BOT page \"Our certifications\", Figma 1111:2392 / 1115:2527). " +
          "Limits: 3 to 6 badges, white ground only (the badge files are made for white). " +
          "Figma 918:5277 (desktop), 918:5705 (mobile). Catalogue module: `awards-strip` (badge row; see also Organisms / Awards).",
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

export const WithTitle = {
  name: "With title (BOT page)",
  args: { title: "Our certifications", showTitle: true },
};

export const WithTitleMobile = {
  name: "With title, mobile",
  args: { title: "Our certifications", showTitle: true },
  globals: mobile,
};
