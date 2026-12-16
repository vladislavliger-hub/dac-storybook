import { techStack, TECH_STACK_CATEGORIES } from "./tech-stack.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// The docs page renders the primary story twice: count renders so every id stays unique.
const renders = {};
const uniqueId = (id) => {
  renders[id] = (renders[id] || 0) + 1;
  return renders[id] === 1 ? id : `${id}-${renders[id]}`;
};

export default {
  title: "Organisms/Tech stack",
  tags: ["autodocs"],
  // Unique ids per story, so the docs page (all stories on one page) has no duplicate ids.
  render: (args, { id }) => techStack({ ...args, id: `${uniqueId(id)}-title` }),
  args: {
    title: "Our Technology Stack",
    lead: "",
    categories: TECH_STACK_CATEGORIES,
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    lead: { control: "text", description: "Optional intro, about 160 characters; empty hides it" },
    categories: {
      control: "object",
      description:
        "3 to 8 rows: `{ icon, title, logos, others }`. Icon is a Lucide name, title 1 line, " +
        "logos up to 3 `{ name, src, size: [w, h] }` (size in Figma pixels in the 122 × 72 box), others a list of tool names.",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Shows the tools and platforms the team works with, grouped by category. " +
          "Each row: a category (32 px Lucide icon with the gradient stroke and an H3), the main logos in three equal fixed boxes (logos in color, no outline), and a text list of other tools separated by middle dots. " +
          "Desktop: 3 columns per row (category in columns 1 to 4, logos 5 to 8, other tools 9 to 12). Tablet: 2 columns (category 1 to 3, logos and other tools 4 to 8). Mobile: 1 column, stacked. " +
          "Icons replace the old detailed Figma icons with the closest Lucide icons: brain-circuit, cog, cloud-cog, chart-area, scan-search, database, monitor-smartphone. " +
          "Content limits: 3 to 8 categories, category title 1 line (about 24 characters), max 3 logos per row, other tools about 140 characters. " +
          "Logo files are white-backed in places, so the block runs on the white ground only. " +
          "Figma 918:5375 (desktop), 918:5794 (mobile). Catalogue module: `tech-stack`.",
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

export const ThreeCategories = {
  name: "Three categories",
  args: { categories: TECH_STACK_CATEGORIES.slice(0, 3) },
};
