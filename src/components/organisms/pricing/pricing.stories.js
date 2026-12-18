import { pricing, PRICING_TEXT, PRICING_CARD } from "./pricing.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Pricing",
  tags: ["autodocs"],
  render: (args) => pricing(args),
  args: {
    title: "Pay salaries at cost and fees that end at transfer",
    highlight: "end at transfer",
    text: PRICING_TEXT,
    link: { label: "Get the fee formula for your team: book a call", href: "#" },
    card: PRICING_CARD,
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    text: { control: "object", description: "1 to 4 paragraphs, about 300 characters each" },
    link: { control: "object", description: "`{ label, href }` link button under the text; null hides it" },
    card: {
      control: "object",
      description: "`{ icon, title, text }` side card (Lucide icon, H3 in H4 size, about 250 characters); null hides it",
    },
    ground: { control: "inline-radio", options: ["sunken", "light"], description: "Section ground; the card takes the other fill" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "How the client pays: H2 with one gradient phrase, a text column with a link button, and a side card. " +
          "The card is the `tile()` from Tile grid (32 px Cool Blue icon, H3 in H4 size, paragraph) in the other fill (white on the sunken ground). " +
          "**Desktop**: text in columns 1 to 6, card in columns 7 to 12, top aligned. **Tablet and mobile**: text, link, then the card. " +
          "Without the card the text spans 8 columns. No tags and no incentives link in the card (Figma note). " +
          "Limits: 1 to 4 paragraphs; one link; card text about 250 characters. " +
          "Figma 1111:2324 (desktop), 1114:3062 (mobile). Catalogue module: `text-with-card`.",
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

export const WithoutCard = {
  name: "Without card",
  args: { card: null },
};
