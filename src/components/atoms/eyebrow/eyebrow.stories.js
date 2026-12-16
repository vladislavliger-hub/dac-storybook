import { eyebrow } from "./eyebrow.js";
import { onDark } from "../../../docs/story-helpers.js";

export default {
  title: "Atoms/Eyebrow",
  tags: ["autodocs"],
  render: (args) => eyebrow(args),
  args: { text: "Deep Tech · Computer Vision", mode: "light", marker: true },
  argTypes: {
    text: { control: "text", description: "About 32 characters. Written in normal case, shown uppercase." },
    mode: { control: "inline-radio", options: ["light", "dark"] },
    marker: { control: "boolean", description: "Short gradient bar before the label" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Uppercase label above a heading. The gradient is used on the marker only; labels are never gradient. Catalogue module: `eyebrow`.",
      },
    },
  },
};

export const Default = {};

export const Dark = {
  args: { mode: "dark" },
  decorators: [onDark],
};

export const WithoutMarker = {
  name: "Without marker",
  args: { marker: false },
};
