import { webinar, WEBINAR_GROUNDS } from "./webinar.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Webinar",
  tags: ["autodocs"],
  render: (args) => webinar(args),
  args: {
    title: "Webinar: How AI in Eye Tracking Can Get You Powerful Consumer Insights",
    highlight: "",
    lead: "",
    image: "webinar/webinar-recording.jpg",
    videoUrl: "#",
    caption: "YouTube · webinar recording",
    playLabel: "Play video",
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 3 lines on desktop (4 columns), no period at the end" },
    highlight: { control: "text", description: "One key phrase of the title (1 to 3 words) in the gradient; max one per screen" },
    lead: { control: "text", description: "Optional short text under the title" },
    image: { control: "text", description: "Video still, path in `public/img/`; shown at 16:9 (`object-fit: cover`)" },
    videoUrl: {
      control: "text",
      description: "Video address: `data-video-url` on the play button and the caption link. Empty renders the caption as plain text.",
    },
    caption: { control: "text", description: "Small text on the still; empty hides it" },
    playLabel: { control: "text", description: "Start of the play button's accessible name; the title follows" },
    ground: { control: "inline-radio", options: WEBINAR_GROUNDS, description: "Sunken (Figma) or white ground" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A recorded webinar or talk: H2 and a video still under a dark ink scrim with a white play button and a small caption. " +
          "The still is one `<button>` (accessible name “Play video: title”) carrying the address in `data-video-url` for the site's player script; " +
          "no player is loaded here. The caption links to the same address, so the video is reachable without JavaScript. " +
          "Desktop: title in columns 1 to 4, video in columns 5 to 12 at 16:9. Tablet and mobile: title above, video full width. " +
          "Variants: sunken (Figma) or white ground, caption as a link or as text. " +
          "Limits: H2 up to 3 lines on desktop, caption one line (about 40 characters), still at least 1280 px wide for sharp results " +
          "(the Figma still is 640 × 480). " +
          "Figma 918:5355 (desktop), 918:5776 (mobile). Catalogue module: `video-block`.",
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

export const WithoutLink = {
  name: "Caption without link",
  args: { videoUrl: "" },
};

export const LightGround = {
  name: "White ground",
  args: { ground: "light" },
};
