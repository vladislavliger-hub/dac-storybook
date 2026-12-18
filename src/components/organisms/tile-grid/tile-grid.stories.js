import {
  tileGrid,
  tile,
  TILE_GRID_PRESETS,
  TILE_GRID_COLUMNS,
  TILE_GRID_LAYOUTS,
  TILE_GRID_GROUNDS,
  TILE_TITLE_SIZES,
} from "./tile-grid.js";
import { tablet, mobile, ground } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Tile grid",
  tags: ["autodocs"],
  render: (args) => tileGrid(args),
  args: { ...TILE_GRID_PRESETS.commitments },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines (stacked) or 3 lines (split), no period" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "Lead under the title: P big in stacked, P in split; empty hides it" },
    items: {
      control: "object",
      description:
        "`{ icon?, eyebrow?, title, content }` per tile. `icon` is a Lucide name; `content` is a list of paragraphs (strings) and lists (`{ list: [...], ordered?: true }`).",
    },
    columns: {
      control: "inline-radio",
      options: TILE_GRID_COLUMNS,
      description: "Tiles per row on desktop in the stacked layout (4 = 3 columns each, 2 = 6 columns each)",
    },
    layout: {
      control: "inline-radio",
      options: TILE_GRID_LAYOUTS,
      description: "stacked: heading above; split: heading in columns 1 to 4, tiles 2 per row in columns 5 to 12",
    },
    ground: {
      control: "inline-radio",
      options: TILE_GRID_GROUNDS,
      description: "Section ground; the tiles take the other fill (sunken tiles on white, white tiles on sunken)",
    },
    titleSize: { control: "inline-radio", options: TILE_TITLE_SIZES, description: "Tile titles in H5 (18 bold) or H4 (22 semibold) look" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Section heading and a grid of flat tiles. Each tile has an optional 32 px Lucide icon in Cool Blue (2 px stroke) or an eyebrow label, a title (H3 element) and its content: paragraphs and real `<ul>`/`<ol>` lists. " +
          "No radius, no shadow, not interactive. Tile fill is the opposite of the section ground. " +
          "**Desktop**: stacked = heading in columns 1 to 8, tiles across 12 columns, `columns` per row; split = heading in columns 1 to 4 (H2 in H3 size), tiles 2 per row in columns 5 to 12. Tile padding 32. " +
          "**Tablet**: heading above, 2 tiles per row, padding 24. **Mobile**: 1 tile per row, padding 24. " +
          "BOT presets in `TILE_GRID_PRESETS`: `commitments` (Four commitments, Figma 1108:2695 / 1114:3039), `legalFrame` (Legal frame, Figma 1111:2346 / 1114:3083) and `startOptions` (Start options, Figma 1108:2411 / 1114:2967). " +
          "`tile()` is exported for single cards (Pricing uses it for the incentives card). " +
          "Why not Benefits: Benefits has no 4-per-row option, no lead, no eyebrow and no lists. " +
          "Limits: 2 to 6 tiles; tile title 2 lines; tile content about 400 characters or a list of up to 6 short items. " +
          "Catalogue module: `feature-cards`.",
      },
    },
  },
};

export const Default = {
  name: "Four commitments (default)",
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};

export const LegalFrame = {
  name: "Legal frame (split, lists)",
  args: { ...TILE_GRID_PRESETS.legalFrame },
};

export const LegalFrameMobile = {
  name: "Legal frame, mobile",
  args: { ...TILE_GRID_PRESETS.legalFrame },
  globals: mobile,
};

export const StartOptions = {
  name: "Start options (2 per row, eyebrows)",
  args: { ...TILE_GRID_PRESETS.startOptions },
};

export const StartOptionsMobile = {
  name: "Start options, mobile",
  args: { ...TILE_GRID_PRESETS.startOptions },
  globals: mobile,
};

export const SingleTile = {
  name: "Single tile",
  render: () =>
    ground(
      `<div style="max-width: 400px">${tile({ ...TILE_GRID_PRESETS.legalFrame.items[0], tag: "div" })}</div>`,
      "light",
    ),
  parameters: {
    docs: { description: { story: "`tile()` on its own, with `tag: \"div\"` outside a tile list." } },
  },
};
