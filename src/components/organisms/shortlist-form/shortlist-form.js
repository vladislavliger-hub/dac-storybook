import "./shortlist-form.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { contactForm, CONTACT_MESSAGES } from "../contact/contact.js";
import { select } from "../../atoms/select/select.js";
import { input } from "../../atoms/input/input.js";
import { radio } from "../../atoms/radio/radio.js";
import { icon } from "../../../utils/icon.js";
import { cx } from "../../../utils/html.js";

/**
 * HubSpot form of the BOT page: portal 6254784, form 25a97b47-a680-471b-8a16-152520be33b7.
 * Production embeds that form into #bot-shortlist-form; this component is the visual spec of it.
 */
export const SHORTLIST_HUBSPOT = {
  portalId: "6254784",
  formId: "25a97b47-a680-471b-8a16-152520be33b7",
  target: "bot-shortlist-form",
};

/** Start timeline options: HubSpot internal values and labels. */
export const SHORTLIST_TIMELINES = [
  { value: "within_3_months", label: "Within 3 months" },
  { value: "p_36_months", label: "3–6 months" },
  { value: "later__exploring", label: "Later / exploring" },
];

/** Planned team size options: HubSpot internal values and labels. */
export const SHORTLIST_TEAM_SIZES = [
  { value: "p_35", label: "3–5" },
  { value: "p_610", label: "6–10" },
  { value: "p_1125", label: "11–25" },
  { value: "p_26", label: "26+" },
];

/** Roles (multiple checkboxes in HubSpot, chips here): internal values and labels. */
export const SHORTLIST_ROLES = [
  { value: "embeddedfirmware", label: "Embedded/firmware" },
  { value: "iotdevice_backend", label: "IoT and device backend" },
  { value: "software_backendfrontend", label: "Software (backend/frontend)" },
  { value: "data", label: "Data" },
  { value: "aiml", label: "AI/ML" },
  { value: "devopscloud", label: "DevOps/cloud" },
  { value: "qa", label: "QA" },
  { value: "plc_mes_automation", label: "PLC / MES / automation" },
  { value: "other", label: "Other" },
];

/** Newsletter consent: HubSpot internal values and labels. */
export const SHORTLIST_CONSENT = [
  { value: "Yes, can be contacted", label: "Yes" },
  { value: "No, do not contact", label: "No" },
];

/**
 * Country codes of the phone field. HubSpot's own list has every country; these few stand in for it.
 * `value` is the ISO code; labels are short ("PL +48") so the select fits next to the number on mobile.
 */
export const SHORTLIST_COUNTRY_CODES = [
  { value: "PL", label: "PL +48" },
  { value: "DE", label: "DE +49" },
  { value: "CH", label: "CH +41" },
  { value: "FR", label: "FR +33" },
  { value: "NL", label: "NL +31" },
  { value: "GB", label: "GB +44" },
  { value: "US", label: "US +1" },
];

/** Intro copy (Figma 1112:2435). */
export const SHORTLIST_INTRO = {
  text: "Two to three pages for your roles and your head office. A person on our team prepares it.",
  items: [
    "The three best-fit cities for your roles",
    "Salary ranges per role",
    "Flights to your head office and a short recommendation",
  ],
};

export const SHORTLIST_NOTE =
  'This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.';

const required$ = `<span class="dac-form-field__required" aria-hidden="true">*</span>`;

const errorHtml = (id, error) =>
  error
    ? `<p class="dac-form-field__error" id="${id}-error">${icon("circle-exclamation-point", { size: 16 })}<span>${error}</span></p>`
    : "";

/** Select field with HubSpot's placeholder ("Please Select"). */
const selectField = ({ id, name, label, options, required, value, error, wide }) =>
  `<div class="${cx("dac-form-field", "dac-contact__field", wide && "dac-contact__field--wide")}">` +
  `<label class="dac-form-field__label" for="${id}">${label}${required ? required$ : ""}</label>` +
  select({ id, name, options, value, required, placeholder: "Please Select", invalid: Boolean(error), describedBy: error ? `${id}-error` : "" }) +
  errorHtml(id, error) +
  `</div>`;

/** Phone with a country code select (HubSpot `useCountryCodeSelect`). */
const phoneField = ({ id, name, label, countries, value, error, wide }) =>
  `<div class="${cx("dac-form-field", "dac-contact__field", wide && "dac-contact__field--wide")}">` +
  `<label class="dac-form-field__label" for="${id}">${label}</label>` +
  `<span class="dac-shortlist__phone">` +
  `<label class="dac-visually-hidden" for="${id}-country">Country code</label>` +
  select({
    id: `${id}-country`,
    name: `${name}_country`,
    options: countries,
    value: "PL",
    placeholder: "",
    className: "dac-shortlist__country",
  }) +
  input({ id, name, type: "tel", value: value || "", autocomplete: "tel-national", invalid: Boolean(error), describedBy: error ? `${id}-error` : "" }) +
  `</span>` +
  errorHtml(id, error) +
  `</div>`;

/** Role chips: real checkboxes styled as chips (selected = ink fill). */
const chipGroup = ({ id, name, label, options, values = [], error }) =>
  `<fieldset class="${cx("dac-form-field", "dac-form-field--group", "dac-contact__field", "dac-contact__field--wide", "dac-shortlist__roles")}"${error ? ` aria-describedby="${id}-error"` : ""}>` +
  `<legend class="dac-form-field__legend">${label}</legend>` +
  `<div class="dac-shortlist__chips">` +
  options
    .map(
      (option) =>
        `<span class="dac-chip">` +
        `<input class="dac-chip__input" type="checkbox" id="${id}-${option.value}" name="${name}" value="${option.value}"${values.includes(option.value) ? " checked" : ""}>` +
        `<label class="dac-chip__label" for="${id}-${option.value}">${option.label}</label>` +
        `</span>`,
    )
    .join("") +
  `</div>` +
  errorHtml(id, error) +
  `</fieldset>`;

/** Consent radios with HubSpot's values. */
const consentGroup = ({ id, name, label, options, value, error }) =>
  `<fieldset class="dac-form-field dac-form-field--group dac-contact__field dac-contact__field--wide"${error ? ` aria-describedby="${id}-error"` : ""}>` +
  `<legend class="dac-form-field__legend">${label}${required$}</legend>` +
  `<div class="dac-form-field__options">` +
  options
    .map((option, index) =>
      radio({
        id: `${id}-${index === 0 ? "yes" : "no"}`,
        name,
        value: option.value,
        label: option.label,
        checked: option.value === value,
        required: true,
        invalid: Boolean(error),
      }),
    )
    .join("") +
  `</div>` +
  errorHtml(id, error) +
  `</fieldset>`;

/**
 * The fields in HubSpot order. `name` is the HubSpot property, `values` and `errors` use it as the key.
 * @param {string} idPrefix
 * @param {Object<string, string|string[]>} values
 * @param {Object<string, string>} errors
 */
export const shortlistFields = (idPrefix, values = {}, errors = {}) => {
  const id = (name) => `${idPrefix}-${name}`;
  return [
    { key: "firstname", name: "firstname", label: "First name", required: true, autocomplete: "given-name" },
    { key: "lastname", name: "lastname", label: "Last name", required: true, autocomplete: "family-name" },
    { key: "email", name: "email", label: "Email", type: "email", required: true, autocomplete: "email" },
    { key: "phone", html: phoneField({ id: id("phone"), name: "phone", label: "Phone number", countries: SHORTLIST_COUNTRY_CODES, value: values.phone, error: errors.phone }) },
    { key: "jobtitle", name: "jobtitle", label: "Job title", autocomplete: "organization-title" },
    { key: "company", name: "company", label: "Company name", required: true, autocomplete: "organization" },
    { key: "bot_hq_location", name: "bot_hq_location", label: "HQ city and country", required: true },
    {
      key: "bot_start_timeline",
      html: selectField({
        id: id("bot_start_timeline"),
        name: "bot_start_timeline",
        label: "Start timeline",
        options: SHORTLIST_TIMELINES,
        required: true,
        value: values.bot_start_timeline,
        error: errors.bot_start_timeline,
      }),
    },
    {
      key: "bot_team_size",
      html: selectField({
        id: id("bot_team_size"),
        name: "bot_team_size",
        label: "Planned team size",
        options: SHORTLIST_TEAM_SIZES,
        required: true,
        value: values.bot_team_size,
        error: errors.bot_team_size,
        wide: true,
      }),
    },
    {
      key: "bot_roles",
      html: chipGroup({
        id: id("bot_roles"),
        name: "bot_roles",
        label: "Roles you need to hire to your company",
        options: SHORTLIST_ROLES,
        values: Array.isArray(values.bot_roles) ? values.bot_roles : [],
        error: errors.bot_roles,
      }),
    },
    { key: "your_message", name: "your_message", label: "Would you like to add anything?", control: "textarea", rows: 4, wide: true },
    {
      key: "marketing_contact_consent",
      html: consentGroup({
        id: id("marketing_contact_consent"),
        name: "marketing_contact_consent",
        label: "Would you like to stay up-to-date with the news about DAC.digital's projects, offers and clients' success stories?",
        options: SHORTLIST_CONSENT,
        value: values.marketing_contact_consent,
        error: errors.marketing_contact_consent,
      }),
    },
  ];
};

export { CONTACT_MESSAGES as SHORTLIST_MESSAGES };

/**
 * Shortlist form: the city shortlist request (Figma desktop 1112:2434, mobile 1115:2647).
 * Production embeds the HubSpot form (portal 6254784, form 25a97b47-…) into `#bot-shortlist-form`;
 * this component is its visual spec, built from the Contact form pieces (contactForm, form-field,
 * input, select, radio atoms). Fields and option values are the HubSpot ones.
 * - Desktop: intro in columns 1 to 4 (H2 in H3 size, paragraph, bullet list), form in columns 5 to 12,
 *   fields 2 per row (Planned team size, roles, message and consent full width).
 * - Tablet: intro above the form, fields 2 per row. Mobile: 1 field per row, full-width Submit.
 * Roles are real checkboxes styled as wrapping chips (8 px radius, 44 px high; selected = ink fill).
 * The phone has a country code select next to the number. A visually hidden H3 names the form,
 * the reCAPTCHA note sits under the button and a <noscript> line gives the email address.
 *
 * @param {object} props
 * @param {string} [props.title="Ask for a free city shortlist"] H2 (H3 size), no period
 * @param {string} [props.highlight="city shortlist"] one phrase of the title in the gradient
 * @param {string} [props.text=SHORTLIST_INTRO.text] paragraph under the title
 * @param {string[]} [props.items=SHORTLIST_INTRO.items] bullet list, 0 to 5 items
 * @param {string} [props.formTitle="Free city shortlist form"] visually hidden H3 that names the form
 * @param {Object<string, string|string[]>} [props.values={}] prefilled values by HubSpot name (bot_roles: array)
 * @param {Object<string, string>} [props.errors={}] error messages by HubSpot name
 * @param {string} [props.action="#"]
 * @param {string} [props.submitLabel="Submit"]
 * @param {string} [props.note=SHORTLIST_NOTE] HTML under the button; empty hides it
 * @param {string} [props.noscript] HTML shown when JavaScript is off (the HubSpot embed needs it)
 * @param {string} [props.target="bot-shortlist-form"] id of the form wrapper, the HubSpot embed target
 * @param {"light"|"sunken"} [props.ground="light"]
 * @param {string} [props.idPrefix="shortlist"] prefix of the heading and field ids (unique per page)
 * @param {string} [props.className=""]
 */
export const shortlistForm = ({
  title = "Ask for a free city shortlist",
  highlight = "city shortlist",
  text = SHORTLIST_INTRO.text,
  items = SHORTLIST_INTRO.items,
  formTitle = "Free city shortlist form",
  values = {},
  errors = {},
  action = "#",
  submitLabel = "Submit",
  note = SHORTLIST_NOTE,
  noscript = 'The form needs JavaScript. To ask for your city shortlist, write to <a href="mailto:hello@dac.digital">hello@dac.digital</a>',
  target = SHORTLIST_HUBSPOT.target,
  ground = "light",
  idPrefix = "shortlist",
  className = "",
} = {}) => {
  const titleId = `${idPrefix}-title`;
  const formTitleId = `${idPrefix}-form-title`;
  return (
    `<section class="${cx("dac-section", ground === "sunken" && "dac-section--sunken", "dac-shortlist", className)}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="dac-shortlist__intro" data-reveal>` +
    sectionHeading({ title, highlight, lead: "", id: titleId, className: "dac-shortlist__heading" }) +
    (text ? `<p class="dac-shortlist__text">${text}</p>` : "") +
    (items && items.length ? `<ul class="dac-shortlist__list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>` : "") +
    `</div>` +
    `<div class="dac-shortlist__form" id="${target}">` +
    `<h3 class="dac-visually-hidden" id="${formTitleId}">${formTitle}</h3>` +
    contactForm({
      fields: shortlistFields(idPrefix, values, errors),
      values,
      errors,
      action,
      submitLabel,
      idPrefix,
      labelledBy: formTitleId,
      note,
    }) +
    (noscript ? `<noscript><p class="dac-shortlist__noscript">${noscript}</p></noscript>` : "") +
    `</div>` +
    `</div></div></section>`
  );
};
