import { caseStudyCards, CASE_CARDS_POC } from "./case-study-cards.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Case study cards",
  tags: ["autodocs"],
  render: (args) => caseStudyCards(args),
  args: {
    title: "Read Our Clients’ Computer Vision Success Stories",
    highlight: "",
    items: CASE_CARDS_POC,
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, 1 line on desktop, no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    items: {
      control: "object",
      description:
        "3 or 6 cards `{ image: { src, alt, width, height }, tags, title, href }`. image.src relative to public/img. " +
        "Tags: 2 recommended. Title: 2 lines recommended. Empty href renders a card without a link.",
    },
    ground: {
      control: "inline-radio",
      options: ["sunken", "default"],
      description: "White cards on #F6F6F7 (Figma) or #F6F6F7 cards on white",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Links to full case studies as cards: cover photo, service tags and the case title. " +
          "Desktop: H2 above three cards of 4 columns. Tablet: 2 per row. Mobile: 1 per row. " +
          "Card: photo at the cover ratio 1200 x 680 (cropped to fit, no tint), white body with the tags (label style, joined by a middle dot) and an H3 at H4 size. " +
          "Behaviour: the whole card is one link (the title link covers the card); hover lifts it 2 px and darkens the outline, keyboard focus draws the focus ring around the card; reduced motion keeps the outline only. " +
          "Variants: sunken ground (Figma) or white with #F6F6F7 cards. " +
          "Content limits: 3 or 6 cards, 2 tags (Figma note; the live page has 3 to 5 and they are kept verbatim), title 2 lines (the live titles run 3 to 4 lines on desktop). " +
          "Figma 997:5301 (desktop), 998:5544 (mobile), PoC Computer Vision page. Catalogue module: `case-study-cards`.",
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

export const WhiteGround = {
  name: "White ground",
  args: { ground: "default" },
};

export const WithoutLinks = {
  name: "Without links",
  args: { items: CASE_CARDS_POC.map((item) => ({ ...item, href: "" })) },
};
