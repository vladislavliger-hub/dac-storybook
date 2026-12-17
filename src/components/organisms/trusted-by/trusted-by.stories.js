import { trustedBy, TRUSTED_BY_TONES } from "./trusted-by.js";
import { intro } from "../intro/intro.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Trusted by",
  tags: ["autodocs"],
  render: (args) => trustedBy(args),
  args: {
    title: "Already trusted us",
    tone: "color",
    divider: true,
  },
  argTypes: {
    title: { control: "text", description: "One line, no period at the end" },
    logos: {
      control: "object",
      description:
        "`{ name, src, size }` per logo; `name` is the alt text, `src` a path in `public/img/`, " +
        "`size` is `[width, height]` in Figma pixels in the 152 × 72 box (the optical size of that logo)",
    },
    tone: { control: "inline-radio", options: TRUSTED_BY_TONES, description: "Logos as supplied (Figma) or in grayscale" },
    divider: { control: "boolean", description: "Hairline above the strip. After a white section the band joins it without extra top padding." },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Client logos with a short title. Every logo sits in an equal fixed box (no outline, no fill) at its own optical size " +
          "(`size` in the data), in color, the same way as the logos in the Tech stack: wide word marks get more width, round and square marks less, " +
          "so no logo dominates. " +
          "Desktop: title in columns 1 to 4, logos in columns 5 to 12, 5 per row (box 72 px high). Tablet: title above, 5 per row. Mobile: 3 per row (box 64 px high). " +
          "Variants: `tone` color (as in Figma) or grayscale; hairline on or off. With the hairline, the band follows a white section without extra top padding (as under the Intro). " +
          "Limits: 6 to 10 logos (9 make 5 + 4), white ground only because some logo files are JPEGs with a white background. " +
          "Figma 918:5133 (desktop), 918:5576 (mobile). Catalogue module: `logo-strip`.",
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

export const WithoutDivider = {
  name: "Without divider",
  args: { divider: false },
};

export const AfterIntro = {
  name: "After the Intro (page context)",
  render: (args) => intro() + trustedBy(args),
};
