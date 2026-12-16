import "./form-field.css";
import { cx } from "../../../utils/html.js";
import { icon } from "../../../utils/icon.js";
import { input } from "../../atoms/input/input.js";
import { textarea } from "../../atoms/textarea/textarea.js";
import { select } from "../../atoms/select/select.js";
import { checkbox } from "../../atoms/checkbox/checkbox.js";
import { radio } from "../../atoms/radio/radio.js";

export const FORM_CONTROLS = ["input", "textarea", "select", "checkbox", "radio-group"];

/**
 * Form field: label + control + hint or error (Figma "Form field" 605:1041, contact form 918:5463).
 * Required fields get `required` on the control and a * after the label (hidden from screen readers,
 * which announce "required" from the attribute).
 *
 * @param {object} props
 * @param {string} [props.id="first-name"] control id; message ids are `${id}-hint` and `${id}-error`
 * @param {string} [props.label="First name"]
 * @param {"input"|"textarea"|"select"|"checkbox"|"radio-group"} [props.control="input"]
 * @param {string} [props.name] defaults to id
 * @param {string} [props.type="text"] input type
 * @param {boolean} [props.required=false]
 * @param {string} [props.hint=""] help text under the control
 * @param {string} [props.error=""] error message; marks the control invalid
 * @param {string} [props.value=""]
 * @param {string} [props.placeholder=""]
 * @param {string} [props.autocomplete=""]
 * @param {Array<string|{value: string, label: string}>} [props.options] for select and radio-group
 * @param {number} [props.rows=4] for textarea
 * @param {"default"|"hover"|"focus"|"error"|"disabled"} [props.state="default"] forces a state for documentation
 * @param {string} [props.className=""]
 */
export const formField = ({
  id = "first-name",
  label = "First name",
  control = "input",
  name,
  type = "text",
  required = false,
  hint = "",
  error = "",
  value = "",
  placeholder = "",
  autocomplete = "",
  options,
  rows = 4,
  state = "default",
  className = "",
} = {}) => {
  const invalid = Boolean(error) || state === "error";
  const hintId = hint ? `${id}-hint` : "";
  const errorId = error ? `${id}-error` : "";
  const describedBy = [errorId, hintId].filter(Boolean).join(" ");
  const disabled = state === "disabled";
  const shared = { id, name: name || id, required, invalid, disabled, describedBy, state: invalid ? "error" : state };
  const required$ = required ? `<span class="dac-form-field__required" aria-hidden="true">*</span>` : "";

  const messages =
    (error
      ? `<p class="dac-form-field__error" id="${errorId}">${icon("circle-exclamation-point", { size: 16 })}<span>${error}</span></p>`
      : "") + (hint ? `<p class="dac-form-field__hint" id="${hintId}">${hint}</p>` : "");

  if (control === "radio-group") {
    const items = (options || ["Yes", "No"])
      .map((option) => (typeof option === "string" ? { value: option.toLowerCase(), label: option } : option))
      .map((option) =>
        radio({
          id: `${id}-${option.value}`,
          name: name || id,
          value: option.value,
          label: option.label,
          checked: option.value === value,
          required,
          invalid,
          disabled,
        }),
      )
      .join("");
    return (
      `<fieldset class="${cx("dac-form-field", "dac-form-field--group", className)}"${describedBy ? ` aria-describedby="${describedBy}"` : ""}>` +
      `<legend class="dac-form-field__legend">${label}${required$}</legend>` +
      `<div class="dac-form-field__options">${items}</div>` +
      messages +
      `</fieldset>`
    );
  }

  if (control === "checkbox") {
    return (
      `<div class="${cx("dac-form-field", "dac-form-field--check", className)}">` +
      checkbox({ ...shared, label, checked: value === true || value === "yes" }) +
      messages +
      `</div>`
    );
  }

  let field;
  if (control === "textarea") field = textarea({ ...shared, value, placeholder, rows });
  else if (control === "select") field = select({ ...shared, value, options });
  else field = input({ ...shared, type, value, placeholder, autocomplete });

  return (
    `<div class="${cx("dac-form-field", className)}">` +
    `<label class="dac-form-field__label" for="${id}">${label}${required$}</label>` +
    field +
    messages +
    `</div>`
  );
};
