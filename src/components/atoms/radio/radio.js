import "./radio.css";
import { cx } from "../../../utils/html.js";

/**
 * Radio button with its label (18 px circle, Figma contact form consent question).
 * Group radios with the same name inside formField({ control: "radio-group" }).
 *
 * @param {object} props
 * @param {string} [props.id="newsletter-yes"]
 * @param {string} [props.name="newsletter"]
 * @param {string} [props.value="yes"]
 * @param {string} [props.label="Yes"]
 * @param {boolean} [props.checked=false]
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.invalid=false]
 * @param {boolean} [props.disabled=false]
 * @param {"default"|"focus"|"error"|"disabled"} [props.state="default"]
 * @param {string} [props.className=""]
 */
export const radio = ({
  id = "newsletter-yes",
  name = "newsletter",
  value = "yes",
  label = "Yes",
  checked = false,
  required = false,
  invalid = false,
  disabled = false,
  state = "default",
  className = "",
} = {}) => {
  const isInvalid = invalid || state === "error";
  const isDisabled = disabled || state === "disabled";
  return (
    `<label class="${cx("dac-radio", state === "focus" && "is-focus", className)}" for="${id}">` +
    `<input class="dac-radio__input" type="radio" id="${id}" name="${name}" value="${value}"` +
    (checked ? " checked" : "") +
    (required ? " required" : "") +
    (isInvalid ? ' aria-invalid="true"' : "") +
    (isDisabled ? " disabled" : "") +
    `>` +
    `<span class="dac-radio__circle" aria-hidden="true"></span>` +
    `<span class="dac-radio__label">${label}</span>` +
    `</label>`
  );
};
