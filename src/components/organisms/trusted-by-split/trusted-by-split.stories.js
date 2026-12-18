import { trustedBySplit, TRUSTED_BY_SPLIT_LOGOS } from "./trusted-by-split.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Trusted by split",
  tags: ["autodocs"],
  render: (args) => trustedBySplit(args),
  args: {
    title: "Companies Across the World Have Already Trusted Our Team’s Expertise",
    text: "Organizations worldwide trust us to identify opportunities, support optimization investments, and provide IT audits tailored to each business’s needs.",
    logos: TRUSTED_BY_SPLIT_LOGOS,
    tone: "color",
  },
  argTypes: {
    title: { control: "text", description: "H2 in H3 size, 3 lines in columns 1 to 4, no period at the end" },
    text: { control: "text", description: "P lead, about 160 characters; empty hides it" },
    logos: {
      control: "object",
      description:
        "`{ name, src, size }` per logo: `name` is the alt text, `src` a path for asset(), `size` [width, height] in Figma pixels in the 152 x 72 box",
    },
    tone: {
      control: "inline-radio",
      options: ["color", "grayscale"],
      description: "Logos as supplied (Figma) or in grayscale",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Client logos with a heading and a lead: the heading on the left, the logo wall on the right. " +
          "Logos follow the Trusted by rules: equal fixed boxes, no outline or fill, each logo at its optical size, in color. " +
          "Desktop: heading and lead in columns 1 to 4, logos 5 per row in columns 5 to 12. Tablet: heading above, 5 per row. Mobile: 3 per row. " +
          "White ground only (some logo files have a white background). " +
          "Use Trusted by (hairline, one-line title) under the intro; use this block when the logos need a lead. " +
          "Variants: color or grayscale logos; lead on or off. " +
          "Limits: heading about 70 characters, lead about 160 characters, 5 to 10 logos. " +
          "Figma IT Audit 983:1037 (desktop), 986:1077 (mobile). Catalogue module: `logo-strip` (split variant).",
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

export const Grayscale = {
  args: { tone: "grayscale" },
};
