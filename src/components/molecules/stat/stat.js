import "./stat.css";
import { cx } from "../../../utils/html.js";
import { icon as lucide } from "../../../utils/icon.js";

/**
 * Stat: Lucide icon with a gradient stroke (32 px), a number and a short label
 * (hero stats row, Figma 969:1156).
 *
 * @param {object} props
 * @param {string} [props.icon="target"] Lucide name (Foundations / Icons); empty hides the icon
 * @param {string} [props.value="80%"] up to 6 characters (80%, <1 cm)
 * @param {string} [props.label="Target accuracy for the next phase"] about 50 characters
 * @param {"light"|"dark"} [props.mode="light"]
 * @param {string} [props.className=""]
 */
export const stat = ({
  icon = "target",
  value = "80%",
  label = "Target accuracy for the next phase",
  mode = "light",
  className = "",
} = {}) =>
  `<div class="${cx("dac-stat", mode === "dark" && "dac-stat--dark", className)}">` +
  (icon ? `<span class="dac-stat__icon">${lucide(icon, { size: 32, gradient: true })}</span>` : "") +
  `<div class="dac-stat__copy">` +
  `<p class="dac-stat__value">${value}</p>` +
  `<p class="dac-stat__label">${label}</p>` +
  `</div></div>`;
