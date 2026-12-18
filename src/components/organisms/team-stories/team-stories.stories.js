import { teamStories, TEAM_STORIES } from "./team-stories.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Team stories",
  tags: ["autodocs"],
  render: (args) => teamStories(args),
  args: {
    title: "See two teams we built in Poland",
    highlight: "in Poland",
    stories: TEAM_STORIES,
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    stories: {
      control: "object",
      description:
        "2 cards `{ logo: { src, alt, width, height }, title, text, value, label, link: { label, href } }`. " +
        "`value` up to about 8 characters; an arrow “→” in it is drawn as the Lucide arrow-right icon (read as “to”).",
    },
    ground: {
      control: "inline-radio",
      options: ["sunken", "light"],
      description: "Sunken ground with white cards (Figma) or white ground with sunken cards",
    },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Teams DAC built and ran for clients, as proof for the Build-Operate-Transfer offer (variant B). " +
          "Each card leads with the client logo (dark), an H3 title and a short text; the footer under a hairline holds the key number with a plain-text label and a link to the case study. " +
          "The cards are not links themselves; only the link is. " +
          "**Desktop:** H2 above, two cards side by side (6 columns each, equal height), footer at the bottom of the card with the number on the left and the link on the right. " +
          "**Tablet:** cards stacked across 8 columns, footer in a row. **Mobile:** cards stacked, the number (H5) and its label above the link; long link labels wrap. " +
          "Variants: sunken ground with white cards (Figma) or white ground with sunken cards. " +
          "On the BOT page the Quote block follows on the same ground (`quote({ joined: true })`), 48 px under the cards. " +
          "Content limits: 2 cards, title 2 lines, text about 220 characters, number up to about 8 characters, label about 30 characters, link label one sentence. " +
          "Figma 1107:2377 (desktop, cards 1151:2828), 1112:2880 (mobile). Catalogue module: `case-study-cards`.",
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

export const LightGround = {
  name: "White ground",
  args: { ground: "light" },
};
