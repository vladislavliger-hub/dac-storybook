import { hero } from "./hero.js";
import { asset } from "../../../utils/asset.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

const PHOTO = {
  src: asset("hero/eye-tracking.webp"),
  alt: "A woman looks at a smartphone; a beam links her eye to a gaze heatmap on the screen",
  kind: "photo",
};

const COVER = {
  src: asset("hero/ai-defect-detection.webp"),
  alt: "Washers on a production line; one is magnified and marked damage detected",
  kind: "cover",
};

export default {
  title: "Organisms/Hero",
  tags: ["autodocs"],
  render: (args) => hero(args),
  args: {
    content: "full",
    image: "photo",
    imageMobile: "none",
    eyebrow: "Deep Tech · Computer Vision",
    title: "Custom AI Eye Tracking Software Development",
    highlight: "AI Eye Tracking",
    description:
      "We are able to achieve market-standard accuracy without the need for dedicated hardware, just using a smartphone or laptop camera as an input device.",
    stats: [
      { icon: "target", value: "80%", label: "Target accuracy for the next phase" },
      { icon: "eye", value: "&lt;1 cm", label: "Target margin of gaze point detection error" },
    ],
    cta: { label: "Book a consulting call", href: "#contact" },
  },
  argTypes: {
    content: {
      control: "inline-radio",
      options: ["full", "short"],
      description: "Full: description and stats row. Short: eyebrow, title and button only.",
    },
    image: {
      control: "inline-radio",
      options: ["photo", "cover"],
      mapping: { photo: PHOTO, cover: COVER },
      description:
        "`{ src, alt, kind, position?, overlay? }`. Photo (kind photo) or gradient cover (kind cover), 1200 × 680. No tint or overlay on photos.",
    },
    imageMobile: {
      control: "inline-radio",
      options: ["none", "cover"],
      mapping: { none: null, cover: { src: COVER.src, kind: "cover" } },
      description:
        "Art direction `{ src, kind? }`: replaces the image on mobile and tablet (below 1280 px), for example a colored cover when the desktop shows a photo. Keeps the alt text of `image`.",
    },
    eyebrow: { control: "text", description: "About 32 characters, shown uppercase; empty hides it" },
    title: { control: "text", description: "H1: 2 lines on desktop, about 45 characters, no period at the end" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    description: { control: "text", description: "Content full only. About 160 characters." },
    stats: {
      control: "object",
      description: "Content full only. 2 or 3 items `{ icon, value, label }` (Stat molecule): value up to 6 characters, label about 50.",
    },
    cta: { control: "object", description: "Primary button `{ label, href }`, about 25 characters, starts with a verb; null hides it" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The first block of a service page and the page's only H1, on the dark ground with the gradient strip on top. " +
          "Desktop: text in columns 1 to 5, column 6 empty, image from column 7 bleeding to the right edge of the screen; the text is centred on the image. " +
          "Content short keeps the cover ratio 1200 × 680 (no crop). Content full adds the description and a stats row under a full-width divider (second stat on column 7); " +
          "the image then stretches to the text height and is cropped by about 24% of its width (`object-fit: cover`, the photo keeps its subject on the right). " +
          "Tablet and mobile: text, then the image full width at 1200 × 680 with a hard edge (no fade), then the stats (in a row on tablet, stacked on mobile). " +
          "`imageMobile` swaps the image for the stacked layout (art direction), as on the Eye Tracking page: photo on desktop, colored cover on mobile (Figma 870:10717, variant A). " +
          "Variants: content full or short; image photo or gradient cover. Photos get no tint or overlay (the Cool Blue tint was dropped). " +
          "The `image.overlay` slot takes extra markup inside the image frame, for example the AI image label (WIP). " +
          "Content limits: H1 2 lines (about 45 characters), one highlighted phrase, description about 160 characters, eyebrow about 32 characters, 2 or 3 stats, one primary button. " +
          "Figma 969:1164 (component set: Breakpoint × Content × Image), 969:4833 (states in context). Map: docs/figma-map.md. Catalogue module: `hero-page`.",
      },
    },
  },
};

export const FullPhoto = {
  name: "Full · Photo",
};

export const FullCover = {
  name: "Full · Gradient cover",
  args: { image: "cover" },
};

export const ShortPhoto = {
  name: "Short · Photo",
  args: { content: "short" },
};

export const ShortCover = {
  name: "Short · Gradient cover",
  args: { content: "short", image: "cover" },
};

export const FullPhotoTablet = {
  name: "Full · Photo · Tablet",
  globals: tablet,
};

export const FullPhotoMobile = {
  name: "Full · Photo · Mobile",
  globals: mobile,
};

export const ShortCoverTablet = {
  name: "Short · Gradient cover · Tablet",
  args: { content: "short", image: "cover" },
  globals: tablet,
};

export const ShortCoverMobile = {
  name: "Short · Gradient cover · Mobile",
  args: { content: "short", image: "cover" },
  globals: mobile,
};

export const ShortPhotoCoverOnMobile = {
  name: "Short · Photo, cover on mobile · Mobile",
  args: { content: "short", imageMobile: "cover" },
  globals: mobile,
};
