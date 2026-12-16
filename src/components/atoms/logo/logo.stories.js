import { logo } from "./logo.js";
import { onDark } from "../../../docs/story-helpers.js";

export default {
  title: "Atoms/Logo",
  tags: ["autodocs"],
  render: (args) => logo(args),
  args: { variant: "dark", href: "", label: "DAC.digital, Infomotion Group" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["dark", "light", "mark"],
      description: "`dark` on light grounds, `light` on dark grounds, `mark` for the icon only",
    },
    href: { control: "text" },
    label: { control: "text", description: "Alternative text" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Brand logo from the style guide (`public/img/brand/`). 32 px high on mobile and tablet, 48 px on desktop; set `--logo-height` to change it. **The pattern inside the mark is always white** on every ground, never black or see-through. Never recolor the mark.",
      },
    },
  },
};

export const Dark = {};

export const Light = {
  args: { variant: "light" },
  decorators: [onDark],
};

export const Mark = {
  args: { variant: "mark", label: "DAC.digital" },
};

export const MarkOnDark = {
  name: "Mark (dark)",
  args: { variant: "mark", label: "DAC.digital" },
  decorators: [onDark],
};
