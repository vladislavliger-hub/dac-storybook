import { divider } from "./divider.js";
import { onDark } from "../../../docs/story-helpers.js";

export default {
  title: "Atoms/Divider",
  tags: ["autodocs"],
  render: (args) => divider(args),
  args: { kind: "line" },
  argTypes: {
    kind: { control: "inline-radio", options: ["line", "gradient-strip"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`line`: 1 px hairline in the mode's border color (#E4E4E4 on light, #4A4A4A on dark). " +
          "`gradient-strip`: the 8 px brand bar at the top edge of the hero and dark panels. The gradient is never a full background.",
      },
    },
  },
};

export const Line = {};

export const LineOnDark = {
  name: "Line (dark)",
  decorators: [onDark],
};

export const GradientStrip = {
  name: "Gradient strip",
  args: { kind: "gradient-strip" },
};
