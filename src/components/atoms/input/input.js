import "./input.css";
import { cx } from "../../../utils/html.js";

export const FIELD_STATES = ["default", "hover", "focus", "error", "disabled"];

const attr = (name, value) => (value === "" || value === undefined || value === null ? "" : ` ${name}="${value}"`);

/**
 * Text input (Figma contact form 918:5463: 44 px, 8 px radius, #F6F6F7 fill, #E4E4E4 outline).
 * Use inside formField() so it gets a visible label.
 *
 * @param {object} props
 * @param {string} [props.id="first-name"]
 * @param {string} [props.name] defaults to id
 * @param {"text"|"email"|"tel"|"url"|"number"|"search"|"password"} [props.type="text"]
 * @param {string} [props.value=""]
 * @param {string} [props.placeholder=""] never a replacement for the label
 * @param {string} [props.autocomplete=""] e.g. "given-name", "email"
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.invalid=false] sets aria-invalid and the error outline
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.describedBy=""] ids of the hint and error messages
 * @param {"default"|"hover"|"focus"|"error"|"disabled"} [props.state="default"] forces a state for documentation
 * @param {string} [props.className=""]
 */
export const input = ({
  id = "first-name",
  name,
  type = "text",
  value = "",
  placeholder = "",
  autocomplete = "",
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
    `<input class="${cx("dac-input", forced, className)}" id="${id}" name="${name || id}" type="${type}"` +
    attr("value", value) +
    attr("placeholder", placeholder) +
    attr("autocomplete", autocomplete) +
    attr("aria-describedby", describedBy) +
    (required ? " required" : "") +
    (isInvalid ? ' aria-invalid="true"' : "") +
    (isDisabled ? " disabled" : "") +
    `>`
  );
};
