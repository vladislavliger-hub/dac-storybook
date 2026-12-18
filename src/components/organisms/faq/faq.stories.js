import { faq, initFaq, FAQ_TF, FAQ_POC, FAQ_BOT } from "./faq.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// Wire the accordion after the story is in the page (idempotent).
const withAccordion = (story) => {
  const html = story();
  setTimeout(() => initFaq(document), 0);
  return html;
};

export default {
  title: "Organisms/FAQ",
  tags: ["autodocs"],
  render: (args) => faq(args),
  decorators: [withAccordion],
  args: {
    title: "Frequently Asked Questions",
    highlight: "",
    items: FAQ_TF,
    open: 0,
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines in the split column, no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    items: {
      control: "object",
      description:
        "3 to 10 items `{ question, answer }`. Question: plain text, 1 line on desktop if possible. Answer: one string or an array of paragraphs, about 600 characters.",
    },
    open: { control: { type: "number", min: -1, step: 1 }, description: "Index of the item open at the start; -1 closes all" },
    ground: {
      control: "inline-radio",
      options: ["sunken", "default"],
      description: "Sunken (#F6F6F7, white items, Figma) or white (items #F6F6F7)",
    },
    idPrefix: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Frequently asked questions as an accordion. " +
          "Desktop: split H2 in columns 1 to 4, questions in columns 5 to 12. Tablet and mobile: heading above, questions across the container (item padding 32 on tablet and desktop, 24 on mobile). " +
          "Closed item: question in H5 and a Lucide plus (24 px, 2 px stroke). Open item: 2 px gradient strip on top, Lucide minus, answer in P Base. " +
          "Behaviour: one item open at a time, the whole header row is the click target (a `<button>` inside an H3 with `aria-expanded` and `aria-controls`; Tab, Enter and Space work). " +
          "Wire it with `initFaq(root)` from `faq.js`; without JavaScript every answer stays visible. " +
          "Open and close animate the panel height and fade the answer (320 ms, `--ease-standard`); with reduced motion they switch at once. " +
          "Variants: sunken ground (Figma) or white; `open` picks the item open at the start. " +
          "Content: `FAQ_TF`, `FAQ_POC` and `FAQ_BOT` hold the original questions and answers of the three pages (the open answer from Figma, closed answers from the live pages). " +
          "Limits: title 2 lines, 3 to 10 questions, answers about 600 characters. " +
          "Figma: TensorFlow 992:5213 / 994:5364, PoC 997:5436 / 998:5601, BOT 1112:2531 / 1115:2746, library item 639:2075. Catalogue module: `faq-accordion`.",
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

export const ProofOfConcept = {
  name: "PoC questions",
  args: { items: FAQ_POC },
};

export const BuildOperateTransfer = {
  name: "BOT questions",
  args: { title: "Get answers before your first call", items: FAQ_BOT },
};

export const AllClosed = {
  name: "All closed",
  args: { open: -1 },
};

export const WhiteGround = {
  name: "White ground",
  args: { ground: "default" },
};
