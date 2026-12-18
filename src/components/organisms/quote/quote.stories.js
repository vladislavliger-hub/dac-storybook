import { quote, QUOTE_PORTRAIT } from "./quote.js";
import { teamStories } from "../team-stories/team-stories.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Quote",
  tags: ["autodocs"],
  render: (args) => quote(args),
  args: {
    text: "We agree the exit before anyone starts. Each person transfers with their consent, by one of three legal routes.",
    name: "Krzysztof Gola",
    role: "Delivery and transfers lead",
    portrait: "photo",
    ground: "sunken",
    joined: false,
  },
  argTypes: {
    text: { control: "text", description: "The quote, about 160 characters, without quotation marks (the gradient mark opens it)" },
    name: { control: "text", description: "Name of the person quoted" },
    role: { control: "text", description: "Role, about 40 characters; empty hides it" },
    portrait: {
      control: "inline-radio",
      options: ["photo", "none"],
      mapping: { photo: QUOTE_PORTRAIT, none: null },
      description: "`{ src, alt, width?, height?, position? }`, any ratio, cropped with object-fit: cover; null hides it",
    },
    ground: {
      control: "inline-radio",
      options: ["sunken", "light"],
      description: "Section ground around the dark card",
    },
    joined: {
      control: "boolean",
      description:
        "Follows a section on the same ground: no top padding, the card sits one heading gap (48 / 40 / 32 px) under the previous block",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A testimonial (variant A): a dark card inside the page margins with the portrait running to the card edge, a gradient quote mark (Lucide quote), " +
          "the quote in H3 size (a large quote, not a heading), the name in P bold and the role as a caption. Markup: `figure` with `blockquote` and `figcaption`. " +
          "**Desktop:** the card spans 12 columns; portrait in columns 1 to 4 at the full card height, text in columns 6 to 11, 64 px padding top and bottom, quote mark 48 px. " +
          "**Tablet:** portrait in columns 1 to 3, text in columns 4 to 8. **Mobile:** portrait on top (358 × 320), text below with 32 / 24 px padding, quote in H4 size, quote mark 40 px. " +
          "Variants: sunken or white ground, with or without the portrait, `joined` to sit 48 px (desktop) under the previous block on the same ground, as on the BOT page after Team stories. " +
          "Content limits: one quote of about 160 characters, name and role one line each. " +
          "Figma 1145:2806 (desktop, card 1142:2817), 1145:2807 (mobile). Catalogue module: `testimonial`.",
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

export const WithoutPortrait = {
  name: "Without portrait",
  args: { portrait: "none" },
};

export const JoinedAfterTeamStories = {
  name: "Joined, after Team stories (BOT)",
  args: { joined: true },
  render: (args) => teamStories() + quote(args),
};

export const JoinedAfterTeamStoriesMobile = {
  name: "Joined, after Team stories (BOT) · Mobile",
  args: { joined: true },
  render: (args) => teamStories() + quote(args),
  globals: mobile,
};
