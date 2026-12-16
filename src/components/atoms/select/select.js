import "../input/input.css";
import "./select.css";
import { cx } from "../../../utils/html.js";
import { icon } from "../../../utils/icon.js";

/**
 * Native select with the input look and a Lucide chevron.
 * Use inside formField() so it gets a visible label.
 *
 * @param {object} props
 * @param {string} [props.id="industry"]
 * @param {string} [props.name] defaults to id
 * @param {Array<string|{value: string, label: string}>} [props.options]
 * @param {string} [props.value=""] selected value
 * @param {string} [props.placeholder="Select an option"] first, empty option
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.invalid=false]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.describedBy=""]
 * @param {"default"|"hover"|"focus"|"error"|"disabled"} [props.state="default"]
 * @param {string} [props.className=""]
 */
export const select = ({
  id = "industry",
  name,
  options = ["Healthcare", "Training and e-Learning", "Retail and eCommerce", "Security and safety"],
  value = "",
  placeholder = "Select an option",
  required = false,
  invalid = false,
  disabled = false,
  describedBy = "",
  state = "default",
  className = "",
} = {}) => {
  const isInvalid = invalid || state === "error";
  const isDisabled = disabled || state === "disabled";
  const forced = state === "hover" || state === "focus" ? `is-${state}` : "";
  const items = options
    .map((option) => (typeof option === "string" ? { value: option, label: option } : option))
    .map((option) => `<option value="${option.value}"${option.value === value ? " selected" : ""}>${option.label}</option>`)
    .join("");
  return (
    `<span class="${cx("dac-select", isDisabled && "dac-select--disabled", className)}">` +
    `<select class="${cx("dac-input", "dac-select__control", forced)}" id="${id}" name="${name || id}"` +
    (describedBy ? ` aria-describedby="${describedBy}"` : "") +
    (required ? " required" : "") +
    (isInvalid ? ' aria-invalid="true"' : "") +
    (isDisabled ? " disabled" : "") +
    `>` +
    (placeholder ? `<option value=""${value ? "" : " selected"}>${placeholder}</option>` : "") +
    items +
    `</select>` +
    `<span class="dac-select__icon">${icon("chevron-down", { size: 16 })}</span>` +
    `</span>`
  );
};
