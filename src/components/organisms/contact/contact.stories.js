import { contact, CONTACT_MESSAGES } from "./contact.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// The docs page renders the primary story twice: count renders so every id stays unique.
const renders = {};
const uniqueId = (id) => {
  renders[id] = (renders[id] || 0) + 1;
  return renders[id] === 1 ? id : `${id}-${renders[id]}`;
};

// Stories only: the form posts to "#", so stop the page from navigating when every field is valid.
// The browser still runs its own required and email checks before this.
const stopSubmit = (story) => {
  const out = story();
  const wrapper = document.createElement("div");
  if (typeof out === "string") wrapper.innerHTML = out;
  else wrapper.appendChild(out);
  wrapper.addEventListener("submit", (event) => event.preventDefault());
  return wrapper;
};

export default {
  title: "Organisms/Contact",
  tags: ["autodocs"],
  decorators: [stopSubmit],
  // Unique ids per story, so the docs page (all stories on one page) has no duplicate ids.
  render: (args, { id }) => contact({ ...args, idPrefix: uniqueId(id) }),
  args: {
    title: "Contact us!",
    emailIntro: "Send us an email:",
    email: "hello@dac.digital",
    submitLabel: "Submit",
    action: "#",
    values: {},
    errors: {},
  },
  argTypes: {
    title: { control: "text", description: "H2, 1 line" },
    emailIntro: { control: "text", description: "Text before the address; empty hides the line" },
    email: { control: "text", description: "Shown as a mailto link" },
    submitLabel: { control: "text", description: "Submit button (send icon), about 25 characters" },
    action: { control: "text", description: "Form action; \"#\" until the form is connected to HubSpot" },
    values: {
      control: "object",
      description: "Prefilled values by field key: firstName, lastName, email, phone, jobTitle, company, help, newsletter (\"yes\" or \"no\")",
    },
    errors: {
      control: "object",
      description: "Error messages by field key; each marks its field invalid and is linked with aria-describedby",
    },
    idPrefix: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The closing block of a page: a heading with the email address and the contact form. Goes last, before the footer. " +
          "Desktop: heading and email in columns 1 to 4, the form in a white panel in columns 5 to 12. Tablet: heading above, form full width, fields 2 per row. Mobile: everything stacked, fields 1 per row, full-width submit button. " +
          "Built from the `formField()` molecule and the submit button atom. Labels are always visible; required fields have `required` (the browser checks them before sending) and a * after the label; inputs have `autocomplete` values (given-name, family-name, email, tel, organization-title, organization). " +
          "Errors are shown under the field with text and an icon (see **With errors**), using HubSpot's default messages. " +
          "The form posts nowhere yet (`action=\"#\"`); it will be connected to HubSpot, and field names already use the HubSpot contact properties (firstname, lastname, email, phone, jobtitle, company, message). " +
          "Content limits: title 1 line, fields as in Figma (do not add fields without a new variant). " +
          "Figma 918:5463 (desktop), 918:5881 (mobile). Catalogue module: `contact-form`.",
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

export const WithErrors = {
  name: "With errors",
  args: {
    values: { email: "anna@" },
    errors: {
      firstName: CONTACT_MESSAGES.required,
      lastName: CONTACT_MESSAGES.required,
      email: CONTACT_MESSAGES.email,
      company: CONTACT_MESSAGES.required,
      newsletter: CONTACT_MESSAGES.required,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "After a failed submit: each invalid field gets the coral outline, `aria-invalid` and a message under it (text and icon, never color alone).",
      },
    },
  },
};
