import "./eyebrow.css";
import { cx } from "../../../utils/html.js";

/**
 * Eyebrow: short gradient marker bar and an uppercase label above a heading.
 * The gradient is on the marker only, never on the label (docs/foundations.md, Gradient).
 *
 * @param {object} props
 * @param {string} [props.text="Deep Tech · Computer Vision"] about 32 characters; written in normal case, shown uppercase
 * @param {"light"|"dark"} [props.mode="light"]
 * @param {boolean} [props.marker=true] show the gradient marker bar
 * @param {string} [props.className=""]
 */
export const eyebrow = ({ text = "Deep Tech · Computer Vision", mode = "light", marker = true, className = "" } = {}) =>
  `<p class="${cx("dac-eyebrow", mode === "dark" && "dac-eyebrow--dark", className)}">` +
  (marker ? `<span class="dac-eyebrow__marker" aria-hidden="true"></span>` : "") +
  `<span class="dac-eyebrow__text">${text}</span></p>`;
