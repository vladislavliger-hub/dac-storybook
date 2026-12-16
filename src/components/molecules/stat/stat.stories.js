import { stat } from "./stat.js";
import { onDark } from "../../../docs/story-helpers.js";

export default {
  title: "Molecules/Stat",
  tags: ["autodocs"],
  render: (args) => stat(args),
  args: {
    icon: "target",
    value: "80%",
    label: "Target accuracy for the next phase",
    mode: "light",
  },
  argTypes: {
    icon: { control: "text", description: "Lucide icon name, see Foundations / Icons. Empty hides the icon." },
    value: { control: "text", description: "Up to 6 characters" },
    label: { control: "text", description: "About 50 characters" },
    mode: { control: "inline-radio", options: ["light", "dark"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Key figure with a Lucide icon (32 px, gradient stroke), the number and a short label. Used in the hero stats row (Figma 969:1156). " +
          "Catalogue module: `stats-row` item.",
      },
    },
  },
};

export const Default = {};

export const Dark = {
  args: { mode: "dark" },
  decorators: [onDark],
};

export const StatsRowDark = {
  name: "Two stats (dark)",
  render: () =>
    `<div class="sb-row" style="gap: var(--space-9)">${stat({ mode: "dark" })}${stat({
      icon: "eye",
      value: "&lt;1 cm",
      label: "Target margin of gaze point detection error",
      mode: "dark",
    })}</div>`,
  decorators: [onDark],
};
