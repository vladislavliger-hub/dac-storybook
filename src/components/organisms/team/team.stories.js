import { team, TEAM_MEMBERS, TEAM_IT, TEAM_LAYOUTS } from "./team.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Team",
  tags: ["autodocs"],
  render: (args) => team(args),
  args: {
    title: "Meet our Team of Computer Vision Experts who Can Build your Eye‑Tracking Software",
    highlight: "",
    lead: "",
    members: TEAM_MEMBERS,
    layout: "rows",
    ground: "default",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines on desktop, no period at the end" },
    highlight: { control: "text", description: "Optional: one phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "Optional intro under the title; empty hides it" },
    members: {
      control: "object",
      description:
        "2 or 4 members: `{ name, bio, image, width, height, focus, link }`. Bio about 360 characters; `focus` is the crop position; `link` is optional (`{ label, href }`).",
    },
    layout: {
      control: "inline-radio",
      options: TEAM_LAYOUTS,
      description: "rows: horizontal cards, 2 per row on desktop (Eye Tracking). columns: vertical cards, 3 per row on desktop (IT Audit)",
    },
    ground: {
      control: "inline-radio",
      options: ["default", "sunken"],
      description: "White ground with #F6F6F7 cards, or sunken ground with white cards",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Introduces the experts behind a service: portrait with the name on the photo, bio beside it, an optional link (for example to publications) at the bottom of the bio. " +
          "Desktop: 2 x 2 horizontal cards, 6 columns each (rows), or 3 vertical cards, 4 columns each, portrait on top (columns). Tablet: 1 horizontal card per row, so the bio keeps about 50 characters per line. Mobile: cards stacked, portrait on top. " +
          "The name sits on a neutral ink fade at the bottom of the photo for contrast; no color tint. Cards are not links. " +
          "Variants: rows or columns layout; white or sunken ground; 2, 3 or 4 members; link on or off per member; optional lead under the title. " +
          "Content limits: name one line, bio about 360 characters, link label about 35 characters. " +
          "Figma 918:5249 (desktop), 918:5679 (mobile); columns: IT Audit 983:975 / 986:1043. Catalogue module: `person-cards`.",
      },
    },
  },
};

export const Default = {};

export const TwoMembers = {
  name: "Two members",
  args: { members: TEAM_MEMBERS.slice(0, 2) },
};

export const Sunken = {
  args: { ground: "sunken" },
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};

export const Columns = {
  name: "Columns (IT Audit)",
  args: { ...TEAM_IT },
};

export const ColumnsTablet = {
  name: "Columns · Tablet",
  args: { ...TEAM_IT },
  globals: tablet,
};

export const ColumnsMobile = {
  name: "Columns · Mobile",
  args: { ...TEAM_IT },
  globals: mobile,
};
