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
    logos: { control: "object", description: "`{ name, src, width, height }` per logo; `name` is the alt text, `src` a path in `public/img/`" },
    tone: { control: "inline-radio", options: TRUSTED_BY_TONES, description: "Logos as supplied (Figma) or in grayscale" },
    divider: { control: "boolean", description: "Hairline above the strip. After a white section the band joins it without extra top padding." },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Client logo strip with a short title. Every logo is centred in a fixed box (72 × 48 on desktop, 88 × 48 on tablet and mobile) " +
          "and scaled with `object-fit: contain`, so each logo gets the same slot. " +
          "Desktop: title in columns 1 to 4, logos in one row in columns 5 to 12. Tablet: title above, 5 logos per row. Mobile: 3 per row. " +
          "Variants: `tone` color (as in Figma) or grayscale; hairline on or off. With the hairline, the band follows a white section without extra top padding (as under the Intro). " +
          "Limits: 6 to 9 logos (9 fit one row on desktop), white ground only because some logo files are JPEGs with a white background. " +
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
