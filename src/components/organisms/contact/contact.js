import "./contact.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { formField } from "../../molecules/form-field/form-field.js";
import { button } from "../../atoms/button/button.js";
import { cx } from "../../../utils/html.js";

/**
 * Fields of the contact form in Figma order (918:5463). `name` uses the HubSpot contact
 * property names, so the form can be connected to HubSpot later without renaming.
 * `wide` fields span both columns from tablet up.
 */
export const CONTACT_FIELDS = [
  { key: "firstName", name: "firstname", label: "First name", required: true, autocomplete: "given-name" },
  { key: "lastName", name: "lastname", label: "Last name", required: true, autocomplete: "family-name" },
  { key: "email", name: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
  { key: "phone", name: "phone", label: "Phone number", type: "tel", autocomplete: "tel" },
  { key: "jobTitle", name: "jobtitle", label: "Job title", autocomplete: "organization-title" },
  { key: "company", name: "company", label: "Company name", required: true, autocomplete: "organization" },
  { key: "help", name: "message", label: "What kind of help do you need?", control: "textarea", rows: 3, wide: true },
  {
    key: "newsletter",
    name: "newsletter",
    label: "Would you like to stay up-to-date with the news about DAC.digital's projects, offers and clients' success stories?",
    control: "radio-group",
    options: ["Yes", "No"],
    required: true,
    wide: true,
  },
];

/** HubSpot's default messages, for the error state. */
export const CONTACT_MESSAGES = {
  required: "Please complete this required field.",
  email: "Email must be formatted correctly.",
};

/**
 * The form panel: white panel with the fields and the submit button.
 * Required fields have `required` (the browser checks them before sending) and a * after the label.
 *
 * @param {object} props
 * @param {Array<object>} [props.fields=CONTACT_FIELDS] see CONTACT_FIELDS
 * @param {Object<string, string>} [props.values={}] prefilled values by field key
 * @param {Object<string, string>} [props.errors={}] error messages by field key; marks the field invalid
 * @param {string} [props.action="#"] where the form posts; "#" until it is connected to HubSpot
 * @param {string} [props.method="post"]
 * @param {string} [props.submitLabel="Submit"]
 * @param {string} [props.idPrefix="contact"] prefix of every field id (unique per page)
 * @param {string} [props.labelledBy=""] id of the heading that names the form
 * @param {string} [props.note=""] HTML under the submit button (e.g. the reCAPTCHA note); empty hides it
 * A field with an `html` string is placed as it is (custom fields such as the phone with a
 * country code or role chips, see Organisms / Shortlist form); add `wide: true` to its own class.
 */
export const contactForm = ({
  fields = CONTACT_FIELDS,
  values = {},
  errors = {},
  action = "#",
  method = "post",
  submitLabel = "Submit",
  idPrefix = "contact",
  labelledBy = "",
  note = "",
} = {}) =>
  `<div class="dac-contact__panel" data-reveal>` +
  `<form class="dac-contact__form" action="${action}" method="${method}"${labelledBy ? ` aria-labelledby="${labelledBy}"` : ""}>` +
  `<div class="dac-contact__fields">` +
  fields
    .map((field) =>
      field.html
        ? field.html
        : formField({
            id: `${idPrefix}-${field.name}`,
            name: field.name,
            label: field.label,
            control: field.control || "input",
            type: field.type || "text",
            required: Boolean(field.required),
            autocomplete: field.autocomplete || "",
            options: field.options,
            rows: field.rows || 4,
            value: values[field.key] ?? "",
            error: errors[field.key] || "",
            className: cx("dac-contact__field", field.wide && "dac-contact__field--wide"),
          }),
    )
    .join("") +
  `</div>` +
  `<div class="dac-contact__actions">${button({ kind: "submit", label: submitLabel, className: "dac-contact__submit" })}</div>` +
  (note ? `<p class="dac-contact__note">${note}</p>` : "") +
  `</form>` +
  `</div>`;

/**
 * Contact: heading with the email address (columns 1 to 4) and the contact form in a white panel
 * (columns 5 to 12) on the sunken ground. Figma 918:5463 (desktop), 918:5881 (mobile).
 * Tablet and mobile: heading above the form; fields 2 per row on tablet, 1 per row on mobile.
 * The form posts nowhere yet (action "#"); it will be connected to HubSpot.
 *
 * @param {object} props
 * @param {string} [props.title="Contact us!"] H2, 1 line
 * @param {string} [props.emailIntro="Send us an email:"] text before the address; empty hides the line
 * @param {string} [props.email="hello@dac.digital"] shown as a mailto link
 * @param {Object<string, string>} [props.values={}] prefilled values by field key (see CONTACT_FIELDS)
 * @param {Object<string, string>} [props.errors={}] error messages by field key
 * @param {string} [props.action="#"]
 * @param {string} [props.submitLabel="Submit"]
 * @param {string} [props.idPrefix="contact"] prefix of the heading and field ids
 * @param {string} [props.className=""]
 */
export const contact = ({
  title = "Contact us!",
  emailIntro = "Send us an email:",
  email = "hello@dac.digital",
  values = {},
  errors = {},
  action = "#",
  submitLabel = "Submit",
  idPrefix = "contact",
  className = "",
} = {}) => {
  const titleId = `${idPrefix}-title`;
  const lead =
    emailIntro && email ? `${emailIntro} <a class="dac-contact__email" href="mailto:${email}">${email}</a>` : "";
  return (
    `<section class="${cx("dac-section", "dac-section--sunken", "dac-contact", className)}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, lead, layout: "split", id: titleId, className: "dac-contact__intro" }) +
    contactForm({ values, errors, action, submitLabel, idPrefix, labelledBy: titleId }) +
    `</div></div></section>`
  );
};
