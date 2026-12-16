import "./tag.css";
import { cx } from "../../../utils/html.js";

/**
 * Tag: a short category label (case studies: max 2 tags). Not interactive.
 *
 * @param {object} props
 * @param {string} [props.text="Computer vision"]
 * @param {"light"|"dark"} [props.mode="light"]
 * @param {string} [props.className=""]
 */
export const tag = ({ text = "Computer vision", mode = "light", className = "" } = {}) =>
  `<span class="${cx("dac-tag", mode === "dark" && "dac-tag--dark", className)}">${text}</span>`;
