import { hero, BOT_PHASES } from "./hero.js";
import { asset } from "../../../utils/asset.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

const PHOTO = {
  src: asset("hero/eye-tracking.webp"),
  alt: "A woman looks at a smartphone; a beam links her eye to a gaze heatmap on the screen",
  kind: "photo",
};

const OFFICE = {
  src: asset("hero/bot-office.webp"),
  alt: "An open-plan engineering office with rows of desks, monitors and plants by tall windows",
  kind: "photo",
  position: "50% 50%",
};

/** Build-Operate-Transfer page (Figma 1123:4459 desktop, 1123:4506 and 1112:2825 mobile). */
const BOT = {
  content: "full",
  image: "office",
  eyebrow: "Build-Operate-Transfer (BOT) in Poland",
  title: "Build your engineering team in Poland. Own it when you are ready.",
  highlight: "team in Poland",
  description:
    "Build-Operate-Transfer in Poland (BOT): we hire the engineers you approve, employ them and run the team on your product. When you are ready, the team transfers to your company, person by person. You do not need a Polish entity to start.",
  stats: [
    { icon: "", value: "One to three months", label: "First starters" },
    { icon: "", value: "6 of 6", label: "people transferred" },
  ],
  cta: { label: "Book a call", href: "#contact" },
  secondaryCta: { label: "Or ask for a free city shortlist", href: "#shortlist", arrow: false },
  phases: BOT_PHASES,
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
    secondaryCta: null,
    phases: null,
  },
  argTypes: {
    content: {
      control: "inline-radio",
      options: ["full", "short"],
      description: "Full: description and stats row. Short: eyebrow, title and button only.",
    },
    image: {
      control: "inline-radio",
      options: ["photo", "cover", "office"],
      mapping: { photo: PHOTO, cover: COVER, office: OFFICE },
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
    cta: {
      control: "object",
      description:
        "Primary button `{ label, href, arrow? }`, about 25 characters, starts with a verb; null hides it. `arrow: false` drops the arrow.",
    },
    secondaryCta: {
      control: "object",
      description:
        "Secondary button `{ label, href, arrow? }` next to the primary (wraps below it on narrow screens); null hides it. The BOT hero sets `arrow: false`.",
    },
    phases: {
      control: "object",
      description:
        "Phase overlay on the bottom edge of the image: `[{ title, text?, short?, people? }]`, 3 to 5 phases; null or [] hides it. " +
        "`text` is the caption under the title (tablet and desktop), `short` replaces the title on mobile, `people` draws that many user icons instead of the text. " +
        "The progress line is the gradient under every phase but the last and white under the last one (the outcome).",
    },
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
          "Optional secondary button (`secondaryCta`) next to the primary, gap 16 px, wrapping below it on mobile (gap 12 px); the arrow is a per-button option (`arrow: false`), the button atom keeps it by default. " +
          "Optional phase overlay (`phases`, Build-Operate-Transfer page): a dark plate on the bottom edge of the image across its full width, one progress line (gradient under Build to Transfer, white under the outcome) and one cell per phase. " +
          "Desktop and tablet: title in P bold with a caption, or a row of user icons for the outcome; mobile: titles only, with short titles (“Your team”). " +
          "Stats without icons (BOT) keep two columns side by side on mobile (Figma 1112:2825); the second stat starts on column 7 on desktop, on the image's left edge. " +
          "Figma 969:1164 (component set: Breakpoint × Content × Image), 969:4833 (states in context); BOT: 1123:4459 (desktop), 1123:4506 and 1112:2825 (mobile), overlay 1144:2817 and 1144:2839. Map: docs/figma-map.md. Catalogue module: `hero-page`.",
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

export const WithPhasesBot = {
  name: "With phases (BOT)",
  args: BOT,
};

export const WithPhasesBotTablet = {
  name: "With phases (BOT) · Tablet",
  args: BOT,
  globals: tablet,
};

export const WithPhasesBotMobile = {
  name: "With phases (BOT) · Mobile",
  args: BOT,
  globals: mobile,
};
