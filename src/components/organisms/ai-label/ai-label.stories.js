import { aiLabel, aiLabelledImage } from "./ai-label.js";
import { hero } from "../hero/hero.js";
import { asset } from "../../../utils/asset.js";
import { tablet, mobile, inContainer } from "../../../docs/story-helpers.js";

const heroWithLabel = ({ kind, text }) =>
  hero({
    image: {
      src: asset("hero/eye-tracking.webp"),
      alt: "A woman looks at a smartphone; a beam links her eye to a gaze heatmap on the screen",
      kind: "photo",
      overlay: aiLabel({ kind, text }),
    },
  });

export default {
  title: "Organisms/AI image label (WIP)",
  tags: ["autodocs"],
  render: (args) => heroWithLabel(args),
  args: {
    kind: "generated",
    text: "",
  },
  argTypes: {
    kind: {
      control: "inline-radio",
      options: ["generated", "modified"],
      description: "AI generated (made with AI) or AI modified (a real photo edited with AI)",
    },
    text: { control: "text", description: "Overrides the label text; keep it short" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "**Work in progress: the design is not final and the label is not in Figma.** " +
          "Images generated or edited with AI get a visible label (EU rules on AI-made content, mainly case study covers). " +
          "The label is an overlay in the bottom-left corner of the image: a solid ink chip with white 13 px bold text and a sparkles icon, " +
          "readable on any photo, 4 px corners like tags. Two texts: **AI generated** and **AI modified**. " +
          "Use `aiLabel({ kind })` inside a positioned image frame, for example the hero's `image.overlay` slot, " +
          "or `aiLabelledImage({ src, alt, kind })` for an image with the label. " +
          "Every label can be switched off or on in CSS with `--dac-ai-label-display` (`none` or `inline-flex`). " +
          "The label is a marker, not a replacement for the alt text. No catalogue module yet.",
      },
    },
  },
};

export const OnHeroPhoto = {
  name: "On the hero photo",
};

export const Modified = {
  name: "AI modified",
  args: { kind: "modified" },
};

export const OnCover = {
  name: "On a cover image",
  render: (args) =>
    aiLabelledImage({
      src: asset("hero/ai-defect-detection.webp"),
      alt: "Washers on a production line; one is magnified and marked damage detected",
      kind: args.kind,
    }),
  decorators: [
    (story) =>
      `<div class="sb-ground">${inContainer(() => `<div class="dac-grid"><div style="--col-md: 1 / span 6; --col-lg: 1 / span 6">${story()}</div></div>`)}</div>`,
  ],
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};
