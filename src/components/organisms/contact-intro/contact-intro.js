import { contactForm } from "../contact/contact.js";
import { cx, nbsp } from "../../../utils/html.js";
import "./contact-intro.css";

/**
 * Contact · intro: the contact form with a page-specific invitation on the left
 * (Figma IT Audit 983:1053 desktop, 986:1093 mobile). The left column holds an H2 (H3 size),
 * short bold statements, the "Contact us!" line (H4 size) and the email address; the form panel is
 * the one of Contact (contactForm), so fields, validation and HubSpot names stay the same.
 * Desktop: intro in columns 1 to 4, form in columns 5 to 12. Tablet and mobile: intro above the form.
 *
 * @param {object} props
 * @param {string} [props.title] H2 in H3 size, 3 lines in columns 1 to 4, no period (a question mark is fine)
 * @param {string} [props.lead=""] regular paragraph under the title (PoC), about 200 characters; empty hides it
 * @param {string[]} [props.statements] short bold paragraphs (Figma P Bold), about 70 characters each; empty array hides them
 * @param {string} [props.subtitle="Contact us!"] H3 in H4 size above the email line; empty hides it
 * @param {string} [props.emailIntro="Send us an email:"] text before the address; empty hides the line
 * @param {string} [props.email="hello@dac.digital"] shown as a mailto link
 * @param {Object<string, string>} [props.values={}] prefilled values by field key (see CONTACT_FIELDS in Contact)
 * @param {Object<string, string>} [props.errors={}] error messages by field key
 * @param {string} [props.action="#"] where the form posts; "#" until it is connected to HubSpot
 * @param {string} [props.submitLabel="Submit"]
 * @param {"sunken"|"default"} [props.ground="sunken"] sunken section with the white form panel (IT Audit) or white
 *   section where the fields sit on the page without a panel (TensorFlow, PoC: Figma 992:5240, 997:5476)
 * @param {string} [props.idPrefix="contact"] id of the section (anchor for "#contact" buttons) and prefix of the heading and field ids
 * @param {string} [props.className=""]
 */
export const contactIntro = ({
  title = "Ready to De-\u2060Risk Your Infrastructure? Book DevOps IT Audit",
  lead = "",
  statements = ["Schedule your customized IT audit now.", "It’s fast, focused, and built to deliver measurable outcomes."],
  subtitle = "Contact us!",
  emailIntro = "Send us an email:",
  email = "hello@dac.digital",
  values = {},
  errors = {},
  action = "#",
  submitLabel = "Submit",
  ground = "sunken",
  idPrefix = "contact",
  className = "",
} = {}) => {
  const titleId = `${idPrefix}-title`;
  return (
    `<section class="${cx("dac-section", ground === "sunken" ? "dac-section--sunken" : "dac-contact-intro--plain", "dac-contact-intro", className)}" id="${idPrefix}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<header class="dac-contact-intro__intro" data-reveal>` +
    `<h2 class="dac-contact-intro__title dac-h3" id="${titleId}">${nbsp(title)}</h2>` +
    (lead ? `<p class="dac-contact-intro__lead">${lead}</p>` : "") +
    (statements && statements.length
      ? `<div class="dac-contact-intro__statements">${statements
          .map((statement) => `<p class="dac-contact-intro__statement">${statement}</p>`)
          .join("")}</div>`
      : "") +
    (subtitle || (emailIntro && email)
      ? `<div class="dac-contact-intro__reach">` +
        (subtitle ? `<h3 class="dac-contact-intro__subtitle dac-h4">${nbsp(subtitle)}</h3>` : "") +
        (emailIntro && email
          ? `<p class="dac-contact-intro__email-line">${emailIntro} <a class="dac-contact__email" href="mailto:${email}">${email}</a></p>`
          : "") +
        `</div>`
      : "") +
    `</header>` +
    contactForm({ values, errors, action, submitLabel, idPrefix, labelledBy: titleId }) +
    `</div></div></section>`
  );
};
