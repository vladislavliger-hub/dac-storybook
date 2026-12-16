import "../input/input.css";
import "./textarea.css";
import { cx } from "../../../utils/html.js";

/**
 * Multi-line text field. Same look as input (Figma contact form 918:5463, 110 px).
 * Use inside formField() so it gets a visible label.
 *
 * @param {object} props
 * @param {string} [props.id="help"]
 * @param {string} [props.name] defaults to id
 * @param {string} [props.value=""]
 * @param {string} [props.placeholder=""]
 * @param {number} [props.rows=4]
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.invalid=false]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.describedBy=""]
 * @param {"default"|"hover"|"focus"|"error"|"disabled"} [props.state="default"]
 * @param {string} [props.className=""]
 */
export const textarea = ({
  id = "help",
  name,
  value = "",
  placeholder = "",
  rows = 4,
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
  return (
    `<textarea class="${cx("dac-input", "dac-textarea", forced, className)}" id="${id}" name="${name || id}" rows="${rows}"` +
    (placeholder ? ` placeholder="${placeholder}"` : "") +
    (describedBy ? ` aria-describedby="${describedBy}"` : "") +
    (required ? " required" : "") +
    (isInvalid ? ' aria-invalid="true"' : "") +
    (isDisabled ? " disabled" : "") +
    `>${value}</textarea>`
  );
};
