import "./tile-grid.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon as lucide } from "../../../utils/icon.js";
import { cx, nbsp } from "../../../utils/html.js";

/**
 * Content of a tile: a string is a paragraph, `{ list, ordered }` is a real list.
 * @typedef {string | {list: string[], ordered?: boolean}} TileBlock
 */

/** Four commitments of the BOT page (Figma 1108:2695). Icons are Lucide names. */
export const BOT_COMMITMENTS = [
  {
    icon: "user-check",
    title: "Decide on every hire yourself",
    content: [
      "You approve the salary band first and interview only a vetted shortlist. During Operate, you can decline anyone at no cost, and we replace them.",
    ],
  },
  {
    icon: "shield-check",
    title: "Leave the employment risk with us",
    content: [
      "DAC.digital sp. z o.o. in Gdańsk employs your team during Build and Operate. We run payroll, social security, benefits and compliance. If someone leaves during Operate, we replace them at no extra Build fee.",
    ],
  },
  {
    icon: "lock-keyhole",
    title: "Own the IP from the first commit",
    content: ["Work product created for you is yours from creation. DAC’s pre-existing tools are licensed to you."],
  },
  {
    icon: "door-open",
    title: "Agree the exit before anyone starts",
    content: [
      "We agree the exit before anyone starts. Each person transfers with their consent, by one of three legal routes. If a transferred person resigns in the agreed period, we replace them.",
    ],
  },
];

/** Six parts of the legal frame (Figma 1111:2346), with the lists of the live page. */
export const BOT_LEGAL_FRAME = [
  {
    icon: "calendar-clock",
    title: "Steer the team on a fixed rhythm",
    content: [
      {
        list: [
          "Weekly delivery sync during mobilisation and the first six weeks.",
          "Monthly steering meeting with the open-book report.",
          "Quarterly executive review, which includes transfer readiness.",
          "Escalation within 3, 5 or 10 business days, by level.",
        ],
      },
      "The Delivery Manager is the single channel for work instructions.",
    ],
  },
  {
    icon: "users",
    title: "Speed up hiring with six things on your side",
    content: [
      {
        ordered: true,
        list: [
          "Interview slots within 5 business days.",
          "Feedback on each candidate within 3 business days.",
          "A decision on who evaluates candidates.",
          "A decision on equipment and office.",
          "Your policy on AI tools.",
          "Your Polish entity live at least 60 days before the first transfer.",
        ],
      },
    ],
  },
  {
    icon: "file-text",
    title: "Review the contracts you sign",
    content: [
      "You sign an NDA before we review your code. A letter of intent can follow the proposal. The engagement then runs on a frame agreement, a service order and a data processing agreement (DPA).",
    ],
  },
  {
    icon: "briefcase",
    title: "Employ your team on Polish contracts for a clean transfer",
    content: [
      "Each engineer signs a Polish employment contract (umowa o pracę) with DAC by default. This makes the transfer cleaner and removes self-employment risk. A B2B contract is used only with your approval.",
    ],
  },
  {
    icon: "user-plus",
    title: "Check the rule for direct hires",
    content: ["If you hire a team member directly within 12 months, the contract treats it as a transfer."],
  },
  {
    icon: "shield-check",
    title: "Check our security terms before procurement asks",
    content: [
      {
        list: [
          "ISO 27001 and ISO 13485 certification.",
          "GDPR compliance and a data processing agreement.",
          "Data processed in the EEA.",
          "Incident notice within 24-48 hours.",
          "An annual audit right for you.",
          "A DORA schedule for financial-sector clients, on request.",
        ],
      },
    ],
  },
];

/** Two start options of the BOT page (Figma 1108:2411). */
export const BOT_START_OPTIONS = [
  {
    eyebrow: "Standard BOT",
    title: "Start on our entity, transfer person by person",
    content: [
      "DAC employs your team during Build and Operate. On your written notice, each person moves to your payroll, with their consent.",
    ],
  },
  {
    eyebrow: "Fast start on T&M",
    title: "Start with DAC engineers while hiring runs",
    content: [
      "Work begins on time and materials. Our engineers start development and take over the knowledge. We hire your people in parallel and step back as they join. A transfer fee applies only if a transfer happens.",
    ],
  },
];

/**
 * Ready-made props of the three BOT blocks built with tileGrid (spread them into the call).
 * Copy is verbatim from Figma.
 */
export const TILE_GRID_PRESETS = {
  commitments: {
    title: "Get four commitments written into your contract",
    highlight: "your contract",
    lead: "",
    items: BOT_COMMITMENTS,
    columns: 4,
    layout: "stacked",
    ground: "light",
    titleSize: "h5",
  },
  legalFrame: {
    title: "Review the legal frame with procurement",
    highlight: "procurement",
    lead: "Read six parts: governance, your preparations, contracts, employment, direct hires and security.",
    items: BOT_LEGAL_FRAME,
    columns: 2,
    layout: "split",
    ground: "light",
    titleSize: "h5",
  },
  startOptions: {
    title: "Choose how your first 3-5 engineers start",
    highlight: "3-5 engineers start",
    lead: "Pick the standard BOT when you can wait for your hires. Pick a fast start when the work cannot wait.",
    items: BOT_START_OPTIONS,
    columns: 2,
    layout: "stacked",
    ground: "sunken",
    titleSize: "h4",
  },
};

export const TILE_GRID_COLUMNS = [2, 3, 4];
export const TILE_GRID_LAYOUTS = ["stacked", "split"];
export const TILE_GRID_GROUNDS = ["light", "sunken"];
export const TILE_TITLE_SIZES = ["h4", "h5"];

const block = (item) =>
  typeof item === "string"
    ? `<p>${item}</p>`
    : item && Array.isArray(item.list)
      ? `<${item.ordered ? "ol" : "ul"} class="dac-tile__list${item.ordered ? " dac-tile__list--ordered" : ""}">` +
        item.list.map((entry) => `<li>${entry}</li>`).join("") +
        `</${item.ordered ? "ol" : "ul"}>`
      : "";

/**
 * Tile: a flat panel with an optional icon (32 px, Cool Blue) or eyebrow, a title and the content
 * (paragraphs and real lists). The fill is the opposite of the section ground (sunken on white,
 * white on sunken). Also used on its own, for example as the incentives card of Pricing.
 *
 * @param {object} props
 * @param {string} [props.icon=""] Lucide name; empty hides it
 * @param {string} [props.eyebrow=""] small uppercase label above the title (Start options); empty hides it
 * @param {string} props.title about 60 characters, no period
 * @param {TileBlock[]} [props.content=[]] paragraphs (strings) and lists (`{ list, ordered }`)
 * @param {"h4"|"h5"} [props.titleSize="h5"] H5 (18 bold) or H4 (22 semibold) look
 * @param {2|3|4} [props.level=3] heading element
 * @param {"li"|"div"} [props.tag="li"] element of the tile (li inside the tile list)
 * @param {string} [props.className=""]
 */
export const tile = ({
  icon = "",
  eyebrow = "",
  title,
  content = [],
  titleSize = "h5",
  level = 3,
  tag = "li",
  className = "",
} = {}) =>
  `<${tag} class="${cx("dac-tile", className)}" data-reveal>` +
  (icon ? `<span class="dac-tile__icon">${lucide(icon, { size: 32 })}</span>` : "") +
  (eyebrow ? `<p class="dac-tile__eyebrow">${eyebrow}</p>` : "") +
  `<h${level} class="${cx("dac-tile__title", `dac-tile__title--${titleSize}`)}">${nbsp(title)}</h${level}>` +
  (content.length ? `<div class="dac-tile__body">${content.map(block).join("")}</div>` : "") +
  `</${tag}>`;

let uid = 0;

/**
 * Tile grid: section heading and a grid of flat tiles (Figma: Four commitments 1108:2695 / 1114:3039,
 * Legal frame 1111:2346 / 1114:3083, Start options 1108:2411 / 1114:2967).
 * - stacked: heading above (columns 1 to 8), tiles across 12 columns, `columns` per row
 *   (4 = 3 columns each, 2 = 6 columns each);
 * - split: heading in columns 1 to 4 (H2 in H3 size), tiles in columns 5 to 12, 2 per row.
 * Tablet: heading above, 2 tiles per row. Mobile: one tile per row, 24 px padding.
 *
 * @param {object} props
 * @param {string} [props.title] H2, no period
 * @param {string} [props.highlight] one phrase of the title in the gradient
 * @param {string} [props.lead=""] lead under the title (P big in stacked, P in split); empty hides it
 * @param {Array<{icon?: string, eyebrow?: string, title: string, content?: TileBlock[]}>} [props.items]
 * @param {2|3|4} [props.columns=4] tiles per row on desktop (stacked); split always has 2
 * @param {"stacked"|"split"} [props.layout="stacked"]
 * @param {"light"|"sunken"} [props.ground="light"] section ground; tiles take the other fill
 * @param {"h4"|"h5"} [props.titleSize="h5"] look of the tile titles
 * @param {string} [props.id] id of the H2; generated when empty
 * @param {string} [props.className=""]
 */
export const tileGrid = ({
  title = TILE_GRID_PRESETS.commitments.title,
  highlight = TILE_GRID_PRESETS.commitments.highlight,
  lead = "",
  items = BOT_COMMITMENTS,
  columns = 4,
  layout = "stacked",
  ground = "light",
  titleSize = "h5",
  id = "",
  className = "",
} = {}) => {
  const titleId = id || `dac-tile-grid-title-${++uid}`;
  const split = layout === "split";
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" && "dac-section--sunken",
      "dac-tile-grid",
      `dac-tile-grid--${layout}`,
      className,
    )}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({
      title,
      highlight,
      lead,
      layout,
      id: titleId,
      className: "dac-tile-grid__heading",
    }) +
    `<ul class="dac-tile-grid__list" role="list" style="--_cols: ${split ? 2 : columns}">` +
    items.map((item) => tile({ ...item, titleSize: item.titleSize || titleSize })).join("") +
    `</ul>` +
    `</div></div></section>`
  );
};
