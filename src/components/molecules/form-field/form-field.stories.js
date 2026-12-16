import { formField, FORM_CONTROLS } from "./form-field.js";
import { FIELD_STATES } from "../../atoms/input/input.js";
import { button } from "../../atoms/button/button.js";

export default {
  title: "Molecules/Form field",
  tags: ["autodocs"],
  render: (args) => `<div style="max-width: 368px">${formField(args)}</div>`,
  args: {
    id: "first-name",
    label: "First name",
    control: "input",
    type: "text",
    required: true,
    hint: "",
    error: "",
    value: "",
    autocomplete: "given-name",
    state: "default",
  },
  argTypes: {
    control: { control: "inline-radio", options: FORM_CONTROLS },
    type: { control: "select", options: ["text", "email", "tel", "url", "number"] },
    state: { control: "select", options: FIELD_STATES, description: "Forces a state for documentation" },
    options: { control: "object" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Label, control and message, as in the HubSpot-style contact form (Figma 605:1041 and 918:5463). " +
          "Mark required fields with `required: true` (adds * to the label and `required` to the control). " +
          "Errors are shown with text and an icon, never with color alone. Catalogue module: part of `contact-form`.",
      },
    },
  },
};

export const Input = {};

export const WithHint = {
  name: "With hint",
  args: { id: "phone", label: "Phone number", type: "tel", required: false, autocomplete: "tel", hint: "With the country code, for example +48" },
};

export const WithError = {
  name: "With error",
  args: { id: "email", label: "Email", type: "email", autocomplete: "email", value: "anna@", error: "Enter an email address like name@company.com" },
};

export const Disabled = { args: { state: "disabled", value: "Anna" } };

export const Textarea = {
  args: { id: "help", label: "What kind of help do you need?", control: "textarea", required: false, autocomplete: "" },
  render: (args) => `<div style="max-width: 752px">${formField(args)}</div>`,
};

export const Select = {
  args: { id: "industry", label: "Industry", control: "select", required: false, autocomplete: "" },
};

export const Checkbox = {
  args: { id: "privacy", label: "I agree to the processing of my personal data", control: "checkbox" },
  render: (args) => `<div style="max-width: 752px">${formField(args)}</div>`,
};

export const RadioGroup = {
  name: "Radio group",
  args: {
    id: "newsletter",
    label: "Would you like to stay up-to-date with the news about DAC.digital's projects, offers and clients' success stories?",
    control: "radio-group",
    options: ["Yes", "No"],
    required: true,
  },
  render: (args) => `<div style="max-width: 752px">${formField(args)}</div>`,
};

export const ContactFormFields = {
  name: "Contact form fields",
  render: () => `
    <form class="sb-stack" style="max-width: 752px" onsubmit="event.preventDefault()">
      <div class="sb-stack" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: var(--space-4)">
        ${formField({ id: "cf-first-name", label: "First name", required: true, autocomplete: "given-name" })}
        ${formField({ id: "cf-last-name", label: "Last name", required: true, autocomplete: "family-name" })}
        ${formField({ id: "cf-email", label: "Email", type: "email", required: true, autocomplete: "email" })}
        ${formField({ id: "cf-phone", label: "Phone number", type: "tel", autocomplete: "tel" })}
        ${formField({ id: "cf-job", label: "Job title", autocomplete: "organization-title" })}
        ${formField({ id: "cf-company", label: "Company name", required: true, autocomplete: "organization" })}
      </div>
      ${formField({ id: "cf-help", label: "What kind of help do you need?", control: "textarea" })}
      ${formField({
        id: "cf-newsletter",
        label: "Would you like to stay up-to-date with the news about DAC.digital's projects, offers and clients' success stories?",
        control: "radio-group",
        options: ["Yes", "No"],
        required: true,
      })}
      <div>${button({ kind: "submit", label: "Submit" })}</div>
    </form>`,
  parameters: {
    docs: {
      description: {
        story: "The fields of the contact form in Figma order. The section layout (intro left, form right) is the `contact-form` organism.",
      },
    },
  },
};
