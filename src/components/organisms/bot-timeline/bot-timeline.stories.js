import { botTimeline, initBotTimeline, BOT_TIMELINE_STEPS } from "./bot-timeline.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// Start the scroll animation after the story is in the page (idempotent; static stories are skipped).
const withTimeline = (story) => {
  const html = story();
  setTimeout(() => initBotTimeline(document), 0);
  return html;
};

const STATIC = { animated: false };

export default {
  title: "Organisms/BOT timeline",
  tags: ["autodocs"],
  render: (args) => botTimeline(args),
  decorators: [withTimeline],
  args: {
    title: "See your team move from our payroll to yours",
    highlight: "yours",
    lead: "Build, Operate and Transfer are the three phases of BOT. Scope comes before them, and ownership follows. Each step moves more control to you.",
    steps: BOT_TIMELINE_STEPS,
    lanes: { ours: "Our payroll", yours: "Your payroll" },
    activeStep: 5,
    animated: true,
    replayLabel: "Replay",
  },
  argTypes: {
    title: { control: "text", description: "H2, max 2 lines, no period at the end" },
    highlight: { control: "text", description: "One phrase of the title (1 to 3 words) in the gradient" },
    lead: { control: "text", description: "P big under the title (P on mobile); empty hides it" },
    steps: {
      control: "object",
      description:
        "3 to 6 steps `{ eyebrow, title, tag?, text, ours?, yours?, zone? }`. `title` is an H3 (“1. Scope”), `tag` a short duration, `text` about 220 characters. " +
        "`ours` and `yours` are the people tokens of the step in each payroll lane: `{ people: [\"slot\" | \"dac\" | \"you\"], label? }` (labels show on desktop only). " +
        "`zone: \"yours\"` puts the step under the Your payroll divider of the desktop rail.",
    },
    lanes: { control: "object", description: "Lane labels `{ ours, yours }`" },
    activeStep: {
      control: { type: "range", min: 1, max: 5, step: 1 },
      description:
        "Step shown in the markup (1 to the number of steps). Default: the last step, the final state shown without JavaScript or with reduced motion. When animated, the script starts at step 1.",
    },
    animated: {
      control: "boolean",
      description: "Scroll animation and Replay button (needs `initBotTimeline()`); false renders `activeStep` as a static state",
    },
    replayLabel: { control: "text", description: "Label of the Replay button" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "How a Build-Operate-Transfer team moves from the DAC payroll to the client's, in five steps: Scope, Build, Operate, Transfer, Own. " +
          "Each step is a card (eyebrow, H3 title, duration tag, text). A payroll view follows the active step with people tokens: a dashed circle is a role still to hire, a gradient disc a person on the DAC payroll, an ink outline a person on the client's payroll. " +
          "Step states: done (sunken), active (ink card with a 4 px gradient bar on the left), next (white, Ink Soft text). " +
          "**Desktop:** title and lead in columns 1 to 8, Replay on the right; the rail in columns 1 to 3 (grey line with the gradient progress, a dot per step: ink when done, gradient with a white ring when active, grey when next; the Our payroll and Your payroll lanes with the tokens and a short label), the steps in columns 4 to 12 (head in 3 columns, text from column 7). " +
          "When the block fits the viewport it is pinned (sticky) and the page scrolls about 60vh per step while it stays in place; the step follows the scroll position. If it does not fit, the step whose card crosses the middle of the screen is active. " +
          "**Tablet and mobile:** a sticky bar with the two payroll lanes and a five-segment progress line, then the cards (tablet: head in 3 columns, text in 5; mobile: stacked); the card crossing the middle of the screen is active. " +
          "Tokens move between positions in 400 ms (ease-out); cards, dots and the progress change in 320 ms. **Replay** plays the five steps again from Scope, one every 900 ms. " +
          "**Without JavaScript, with `prefers-reduced-motion: reduce` or with `animated: false`** the block is static: every step is readable, the markup shows `activeStep` (by default the final state) and the Replay button is hidden. " +
          "Start the animation with `initBotTimeline(root)` after the markup is in the page (Storybook does it in a decorator). " +
          "Content limits: 3 to 6 steps, step title 1 line, tag about 32 characters, text about 220 characters, up to 3 tokens per lane. " +
          "Figma 1125:2663 (desktop), 1125:3045 (mobile), states 1125:2738 (Desktop and Mobile · state 1 to 5). Catalogue module: `process-timeline`.",
      },
    },
  },
};

export const Default = {
  name: "Default (animated)",
};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};

export const State1Scope = {
  name: "State 1 · Scope active",
  args: { ...STATIC, activeStep: 1 },
};

export const State2Build = {
  name: "State 2 · Build active",
  args: { ...STATIC, activeStep: 2 },
};

export const State3Operate = {
  name: "State 3 · Operate active",
  args: { ...STATIC, activeStep: 3 },
};

export const State4Transfer = {
  name: "State 4 · Transfer active",
  args: { ...STATIC, activeStep: 4 },
};

export const State5Own = {
  name: "State 5 · Own active (static, final)",
  args: { ...STATIC, activeStep: 5 },
};

export const State2BuildMobile = {
  name: "State 2 · Build active · Mobile",
  args: { ...STATIC, activeStep: 2 },
  globals: mobile,
};

export const State4TransferMobile = {
  name: "State 4 · Transfer active · Mobile",
  args: { ...STATIC, activeStep: 4 },
  globals: mobile,
};
