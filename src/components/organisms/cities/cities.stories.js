import { cities, CITIES_PHOTO, CITIES_TEXT, CITIES_CARDS, CITIES_TABLE } from "./cities.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Cities",
  tags: ["autodocs"],
  render: (args) => cities(args),
  args: {
    title: "Choose the city with the pool for your roles",
    highlight: "for your roles",
    lead: "See eight cities, our location analyses and what we add to a web or AI search.",
    photo: CITIES_PHOTO,
    text: CITIES_TEXT,
    cards: CITIES_CARDS,
    table: CITIES_TABLE,
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "Lead in P big; empty hides it" },
    photo: {
      control: "object",
      description: "`{ src, alt, caption, width, height }`; `src` is a path in `public/img/`, wide crop (about 1536 x 582); null hides it",
    },
    text: { control: "object", description: "Paragraphs under the photo (columns 1 to 8)" },
    cards: {
      control: "object",
      description:
        "Facts cards, variant G: `{ stat: { value, label }, title, text?, facts?: [{ value, text, source }], note? }`; 0 to 2 cards",
    },
    table: {
      control: "object",
      description: "`{ title, columns: [{ label, span }], rows, highlight }` comparison under an H3; spans add up to 12; null hides it",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Where to build the team. On the sunken ground: H2 with one gradient phrase and a P big lead; a wide office photo (no radius, no tint) with a caption; two paragraphs; " +
          "two facts cards (variant G, both white: stat in H2 size with a label, 2 px gradient strip, H3 in H4 size, then a text with a dated note or a list of dated facts); " +
          "an H3 in H4 size and the comparison table (`compareGrid` from Compare table, in a white card, the \"DAC adds\" column highlighted). " +
          "**Desktop**: photo across 12 columns, text in columns 1 to 8, cards 6 columns each, table on 3 + 4 + 5 columns (Figma 270 / 400 / 482 px). " +
          "**Tablet** (not designed): cards stacked, the table keeps its columns. " +
          "**Mobile**: all stacked; photo at the same ratio; the table turns into topic cards: the topic (H5), \"Web or AI search\" label above its value, and the \"DAC adds\" box (white, 2 px gradient bar). " +
          "All parts are 48 / 40 / 32 px apart. Limits: 2 cards; a card text about 200 characters or 2 to 3 facts; 3 to 6 table rows. " +
          "Figma 1111:2401 (desktop), 1115:2537 (mobile). Catalogue module: `location-facts`.",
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

export const WithoutPhoto = {
  name: "Without photo",
  args: { photo: null },
};
