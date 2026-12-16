import { tag } from "./tag.js";
import { onDark, onSunken } from "../../../docs/story-helpers.js";

export default {
  title: "Atoms/Tag",
  tags: ["autodocs"],
  render: (args) => tag(args),
  args: { text: "Computer vision", mode: "light" },
  argTypes: {
    text: { control: "text" },
    mode: { control: "inline-radio", options: ["light", "dark"] },
  },
  parameters: {
    docs: {
      description: {
        component: "Short category label, for example on case study cards (max 2 per card). Not a link and not a button.",
      },
    },
  },
};

export const Default = {};

export const OnSunken = {
  name: "On sunken ground",
  decorators: [onSunken],
};

export const Dark = {
  args: { mode: "dark" },
  decorators: [onDark],
};

export const Pair = {
  render: () => `<div class="sb-row">${tag({ text: "Computer vision" })}${tag({ text: "Healthcare" })}</div>`,
};
