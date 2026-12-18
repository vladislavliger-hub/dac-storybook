import { expert } from "./expert.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// The docs page renders the primary story twice: count renders so every id stays unique.
const renders = {};
const uniqueId = (id) => {
  renders[id] = (renders[id] || 0) + 1;
  return renders[id] === 1 ? id : `${id}-${renders[id]}`;
};

export default {
  title: "Organisms/Expert",
  tags: ["autodocs"],
  // Unique ids per story, so the docs page (all stories on one page) has no duplicate ids.
  render: (args, { id }) => expert({ ...args, id: `${uniqueId(id)}-title` }),
  args: {
    name: "Marek S. Tatara, PhD",
    role: "Computer Vision Expert",
    title: "New: Computer Vision Consulting!",
    text: "Check how vision systems can impact your business. Book a consulting call to learn more and see how we can help you build your gaze estimation system.",
    buttonLabel: "Book a call with me",
    buttonHref: "#",
    photo: "expert/marek-tatara.jpg",
    photoAlt: "Portrait of Marek S. Tatara",
    ground: "sunken",
    joined: false,
    photoColumns: 3,
    ornament: false,
    personBreak: false,
  },
  argTypes: {
    name: { control: "text", description: "Shown uppercase in the eyebrow line, joined to the role with ·" },
    role: { control: "text", description: "Name and role together about 50 characters" },
    title: { control: "text", description: "H2 in the H3 size, max 2 lines, no period (the Figma copy ends with !)" },
    text: { control: "text", description: "About 220 characters; empty hides it" },
    buttonLabel: { control: "text", description: "Primary button, about 25 characters, starts with a verb; empty hides it" },
    buttonHref: { control: "text" },
    photo: {
      control: "select",
      options: ["expert/marek-tatara.jpg", "expert/radoslaw-szmit.webp", ""],
      description: "Portrait path for asset(); empty hides the portrait (image on/off)",
    },
    photoAlt: { control: "text" },
    ground: {
      control: "inline-radio",
      options: ["sunken", "default"],
      description: "Sunken (#F6F6F7, white card) or white (the card turns #F6F6F7)",
    },
    joined: {
      control: "boolean",
      description: "No top padding, for use right after a section with the same ground",
    },
    photoColumns: {
      control: "inline-radio",
      options: [3, 2],
      description: "Desktop portrait width in columns: 3 (Eye Tracking) or 2 (BOT page CTA, text from column 3)",
    },
    ornament: { control: "boolean", description: "DAC ornament (ink at 6%) clipped at the right of the card, behind the text" },
    personBreak: { control: "boolean", description: "Mobile: name and role on two lines (BOT page) instead of name · role" },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Puts a named expert next to a direct call to action (book a consulting call). Goes in the second half of a page, before Contact. " +
          "Four text styles only: name and role as one eyebrow line, the H2 (H3 size), the body text and one primary button. " +
          "Desktop: portrait in columns 1 to 3, text from column 4 (body capped at about 75 characters per line). " +
          "Tablet: the same on 8 columns (portrait 1 to 3, text 4 to 8). Mobile: square portrait in columns 1 to 2 with the name next to it, text and button below. " +
          "Variants: portrait on or off; sunken ground (default, white card) or white ground (#F6F6F7 card); `joined` removes the top padding when the block follows a section with the same ground, as after the Webinar block in Figma; " +
          "`photoColumns: 2` for a narrow portrait (columns 1 to 2 on desktop), `ornament` for the DAC ornament clipped at the right edge, `personBreak` for name and role on two lines on mobile. " +
          "The BOT page CTA (Radosław Szmit, Figma 1112:2582 desktop, 1115:2796 mobile) uses all three on the white ground: see the BOT CTA stories. " +
          "Content limits: name and role about 50 characters, title 2 lines, text about 220 characters, button label about 25 characters. " +
          "The portrait is shown without any color overlay. Figma 918:5364 (desktop), 918:5783 (mobile). Catalogue module: `expert-quote`.",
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
  args: { photo: "" },
};

export const WhiteGround = {
  name: "White ground",
  args: { ground: "default" },
};

const BOT_CTA = {
  name: "Radosław Szmit",
  role: "Chief Business Officer",
  title: "Plan your team with Radosław Szmit",
  text: "Book a call with Radosław Szmit, our Chief Business Officer. We discuss your goals, the team you need and the city options.",
  buttonLabel: "Book a call",
  buttonHref: "#",
  photo: "expert/radoslaw-szmit.webp",
  photoAlt: "Portrait of Radosław Szmit",
  ground: "default",
  photoColumns: 2,
  ornament: true,
  personBreak: true,
};

export const BotCta = {
  name: "BOT CTA (Radosław Szmit)",
  args: BOT_CTA,
};

export const BotCtaMobile = {
  name: "BOT CTA, mobile",
  args: BOT_CTA,
  globals: mobile,
};
