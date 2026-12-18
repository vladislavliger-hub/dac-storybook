import { shortlistForm, SHORTLIST_INTRO, SHORTLIST_NOTE, SHORTLIST_MESSAGES } from "./shortlist-form.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// The docs page renders the primary story twice: count renders so every id stays unique.
const renders = {};
const uniqueId = (id) => {
  renders[id] = (renders[id] || 0) + 1;
  return renders[id] === 1 ? id : `${id}-${renders[id]}`;
};

// Stories only: the form posts to "#", so stop the page from navigating when every field is valid.
const stopSubmit = (story) => {
  const out = story();
  const wrapper = document.createElement("div");
  if (typeof out === "string") wrapper.innerHTML = out;
  else wrapper.appendChild(out);
  wrapper.addEventListener("submit", (event) => event.preventDefault());
  return wrapper;
};

const MAPPING = [
  "| HubSpot markup | Our class / style | Look |",
  "| --- | --- | --- |",
  "| `form.hs-form` (`stacked`) | `.dac-contact__form` | column, 16 px gap |",
  "| `fieldset.form-columns-2`, `.form-columns-1` | `.dac-contact__fields` (2 columns from 768 px), `.dac-contact__field--wide` | 2 fields per row, 16 px gaps; 1 per row on mobile |",
  "| `.hs-form-field` | `.dac-form-field` | label, control and message in a column, 8 px gap |",
  "| `.hs-form-field > label` | `.dac-form-field__label` | 14 px, Ink Soft; required `*` after it (`.hs-form-required` = `.dac-form-field__required`) |",
  "| `.hs-input` (text, email, tel, textarea) | `.dac-input` (atom Input / Textarea) | 44 px high, 8 px radius, #F6F6F7 fill, 1 px #E4E4E4 line, 17 px text; focus: white fill, Ink Soft line, Cool Blue ring |",
  "| `select.hs-input` | `.dac-select` + `.dac-select__control` (atom Select) | as `.dac-input` with a chevron, 48 px right padding; first option \"Please Select\" |",
  "| `.hs-fieldtype-intl-phone` (country `select.hs-input` + `input.hs-input`) | `.dac-shortlist__phone` | two controls on one row (2 : 3), 8 px gap; short country labels (\"PL +48\") |",
  "| `.hs_bot_roles .inputs-list` + `.hs-form-checkbox` | `.dac-shortlist__chips` + `.dac-chip` | chips: wrap, 8 px gap; label 44 px high, 8 / 14 px padding, 8 px radius, 1 px #7A7A7A line, white; checked = Ink fill, white text; the checkbox is hidden visually but stays focusable (focus ring on the chip) |",
  "| `.inputs-list` + `.hs-form-radio` (consent) | `.dac-form-field__options` + `.dac-radio` (atom Radio) | inline, 24 px gap; legend 14 px Ink |",
  "| `.hs-error-msgs` / `.hs-error-msg` | `.dac-form-field__error` | 13 px Ink with the coral `circle-exclamation-point` icon; the control gets a coral line (`.hs-input.error` = `[aria-invalid=true]`) |",
  "| `.hs-button` (`input[type=submit]`) | `.dac-button--submit` (atom Button, Kind Submit) | Ink pill with the gradient glow and the send icon; full width on mobile |",
  "| `.legal-consent-container`, reCAPTCHA text | `.dac-contact__note` | 13 px Ink Soft, links underlined |",
].join("\n");

export default {
  title: "Organisms/Shortlist form",
  tags: ["autodocs"],
  decorators: [stopSubmit],
  render: (args, { id }) => shortlistForm({ ...args, idPrefix: uniqueId(id) }),
  args: {
    title: "Ask for a free city shortlist",
    highlight: "city shortlist",
    text: SHORTLIST_INTRO.text,
    items: SHORTLIST_INTRO.items,
    formTitle: "Free city shortlist form",
    values: {},
    errors: {},
    submitLabel: "Submit",
    note: SHORTLIST_NOTE,
    ground: "light",
  },
  argTypes: {
    title: { control: "text", description: "H2 in H3 size, 1 line on desktop, no period" },
    highlight: { control: "text", description: "One phrase of the title in the gradient" },
    text: { control: "text", description: "Paragraph under the title, about 100 characters" },
    items: { control: "object", description: "Bullet list of what the client gets, 0 to 5 items" },
    formTitle: { control: "text", description: "Visually hidden H3 that names the form (live page)" },
    values: {
      control: "object",
      description: "Prefilled values by HubSpot name, e.g. `{ bot_roles: [\"embeddedfirmware\", \"aiml\"], bot_team_size: \"p_610\" }`",
    },
    errors: { control: "object", description: "Error messages by HubSpot name; marks the field invalid" },
    submitLabel: { control: "text", description: "HubSpot submit text" },
    note: { control: "text", description: "HTML under the button (reCAPTCHA note with its two links); empty hides it" },
    ground: { control: "inline-radio", options: ["light", "sunken"], description: "Section ground (Figma: light)" },
    action: { table: { disable: true } },
    noscript: { table: { disable: true } },
    target: { table: { disable: true } },
    idPrefix: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Request for a free city shortlist. **Production embeds the HubSpot form** (portal 6254784, form id 25a97b47-a680-471b-8a16-152520be33b7) into `#bot-shortlist-form`; " +
          "this component is the visual spec of that form, built from the Contact form pieces (`contactForm`, Form field, Input, Select, Radio, Button). Field names and option values are the HubSpot ones.\n\n" +
          "**Desktop**: intro in columns 1 to 4 (H2 in H3 size, paragraph, bullet list), form in columns 5 to 12 with fields 2 per row; Planned team size, the roles, the message and the consent run full width. " +
          "**Tablet**: intro above, fields 2 per row. **Mobile**: one field per row, full-width Submit.\n\n" +
          "Fields in HubSpot order: First name*, Last name*, Email*, Phone number (country code select + number), Job title, Company name*, HQ city and country*, Start timeline* (Within 3 months / 3–6 months / Later / exploring), " +
          "Planned team size* (3–5 / 6–10 / 11–25 / 26+), Roles you need to hire to your company (9 chips), Would you like to add anything?, the newsletter consent* (Yes / No), Submit and the reCAPTCHA note. " +
          "A visually hidden H3 \"Free city shortlist form\" names the form; a `<noscript>` line gives hello@dac.digital, as the embed needs JavaScript.\n\n" +
          "**Role chips**: real checkboxes (`name=bot_roles`, several can be checked) styled as wrapping chips: 44 px high, 8 px radius, Muted outline on white; selected = Ink fill with white text. The input covers the chip with opacity 0, so click, keyboard (Tab, Space) and screen readers work as for any checkbox.\n\n" +
          "**HubSpot mapping**: style the embedded form with these rules so it looks like this spec.\n\n" +
          MAPPING +
          "\n\nFigma 1112:2434 (desktop), 1115:2647 (mobile). Catalogue module: `lead-form`.",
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

export const Filled = {
  name: "Filled (roles selected, as Figma)",
  args: {
    values: {
      firstname: "Anna",
      lastname: "Weber",
      email: "anna.weber@example.com",
      company: "Example GmbH",
      bot_hq_location: "Munich, Germany",
      bot_start_timeline: "p_36_months",
      bot_team_size: "p_610",
      bot_roles: ["embeddedfirmware", "aiml"],
      marketing_contact_consent: "No, do not contact",
    },
  },
};

export const WithErrors = {
  name: "With errors",
  args: {
    values: { email: "anna.weber@" },
    errors: {
      firstname: SHORTLIST_MESSAGES.required,
      email: SHORTLIST_MESSAGES.email,
      bot_start_timeline: SHORTLIST_MESSAGES.required,
      marketing_contact_consent: SHORTLIST_MESSAGES.required,
    },
  },
};
