import "./checkbox.css";
import { cx } from "../../../utils/html.js";
import { icon } from "../../../utils/icon.js";

/**
 * Checkbox with its label (4 px radius, 18 px box). The native input stays in the
 * page for the keyboard and screen readers; the box is drawn next to it.
 *
 * @param {object} props
 * @param {string} [props.id="consent"]
 * @param {string} [props.name] defaults to id
 * @param {string} [props.value="yes"]
 * @param {string} [props.label="I agree to the processing of my personal data"]
 * @param {boolean} [props.checked=false]
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.invalid=false]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.describedBy=""]
 * @param {"default"|"focus"|"error"|"disabled"} [props.state="default"]
 * @param {string} [props.className=""]
 */
export const checkbox = ({
  id = "consent",
  name,
  value = "yes",
  label = "I agree to the processing of my personal data",
  checked = false,
  required = false,
  invalid = false,
  disabled = false,
  describedBy = "",
  state = "default",
  className = "",
} = {}) => {
  const isInvalid = invalid || state === "error";
  const isDisabled = disabled || state === "disabled";
  return (
    `<label class="${cx("dac-checkbox", state === "focus" && "is-focus", className)}" for="${id}">` +
    `<input class="dac-checkbox__input" type="checkbox" id="${id}" name="${name || id}" value="${value}"` +
    (checked ? " checked" : "") +
    (required ? " required" : "") +
    (isInvalid ? ' aria-invalid="true"' : "") +
    (isDisabled ? " disabled" : "") +
    (describedBy ? ` aria-describedby="${describedBy}"` : "") +
    `>` +
    `<span class="dac-checkbox__box" aria-hidden="true">${icon("check", { size: 16 })}</span>` +
    `<span class="dac-checkbox__label">${label}${required ? '<span class="dac-checkbox__required" aria-hidden="true">*</span>' : ""}</span>` +
    `</label>`
  );
};
