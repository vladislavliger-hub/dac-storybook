import { contactIntro } from "./contact-intro.js";
import { CONTACT_MESSAGES } from "../contact/contact.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Organisms/Contact intro",
  tags: ["autodocs"],
  render: (args) => contactIntro(args),
  args: {
    title: "Ready to De-\u2060Risk Your Infrastructure? Book DevOps IT Audit",
    lead: "",
    statements: ["Schedule your customized IT audit now.", "It’s fast, focused, and built to deliver measurable outcomes."],
    subtitle: "Contact us!",
    emailIntro: "Send us an email:",
    email: "hello@dac.digital",
    values: {},
    errors: {},
    submitLabel: "Submit",
    ground: "sunken",
  },
  argTypes: {
    title: { control: "text", description: "H2 in H3 size, 3 lines in columns 1 to 4, no period at the end (a question mark is fine)" },
    lead: { control: "text", description: "Regular paragraph under the title (PoC), about 200 characters; empty hides it" },
    statements: { control: "object", description: "Short bold paragraphs, about 70 characters each; an empty array hides them" },
    subtitle: { control: "text", description: "H3 in H4 size above the email line; empty hides it" },
    emailIntro: { control: "text", description: "Text before the address; empty hides the line" },
    email: { control: "text" },
    values: { control: "object", description: "Prefilled values by field key (see Contact, CONTACT_FIELDS)" },
    errors: { control: "object", description: "Error messages by field key" },
    submitLabel: { control: "text" },
    ground: {
      control: "inline-radio",
      options: ["sunken", "default"],
      description: "Sunken section with the white form panel (IT Audit) or white section with the fields on the page (TensorFlow, PoC)",
    },
    action: { table: { disable: true } },
    idPrefix: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The closing contact block with a page-specific invitation: an H2 in H3 size, short bold statements, the “Contact us!” line and the email address on the left, " +
          "the Contact form panel on the right (the same fields, validation and HubSpot names as Contact). " +
          "Desktop: intro in columns 1 to 4, form in columns 5 to 12. Tablet and mobile: intro above the form; fields 2 per row on tablet, 1 per row on mobile. " +
          "Variants: with or without statements, with a regular lead (PoC), sunken ground with the white panel (IT Audit) or white ground without a panel (TensorFlow, PoC); with an error state. Limits: title about 60 characters, 1 to 3 statements of about 70 characters. " +
          "The email line uses Ink Soft instead of the Figma grey for AA contrast. " +
          "Figma IT Audit 983:1053 (desktop), 986:1093 (mobile); TensorFlow 992:5240; PoC 997:5476. Catalogue module: `contact-form` (intro variant).",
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

export const WithoutStatements = {
  name: "Without statements",
  args: { statements: [] },
};

export const WithErrors = {
  name: "With errors",
  args: { errors: { firstName: CONTACT_MESSAGES.required, email: CONTACT_MESSAGES.email } },
};

export const WhiteGround = {
  name: "White ground (TensorFlow)",
  args: { title: "Use Our Expertise in TensorFlow Development Services", statements: [], ground: "default", idPrefix: "contact-tf" },
};

export const WithLead = {
  name: "With lead (PoC)",
  args: {
    title: "Start Your Computer Vision Journey with Us and Build a Proof of Concept",
    lead: "Start your project by validating its feasibility and technological approach through a PoC. Consult our experts and create a roadmap for your project. Contact us and tell us what you need.",
    statements: [],
    ground: "default",
    idPrefix: "contact-poc",
  },
};
