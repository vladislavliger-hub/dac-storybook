import "./divider.css";
import { cx } from "../../../utils/html.js";

/**
 * Divider.
 * - line: 1 px hairline between groups (uses the mode's border color).
 * - gradient-strip: the 8 px brand bar on the top edge of the hero and dark panels.
 *
 * @param {object} props
 * @param {"line"|"gradient-strip"} [props.kind="line"]
 * @param {string} [props.className=""]
 */
export const divider = ({ kind = "line", className = "" } = {}) =>
  kind === "gradient-strip"
    ? `<div class="${cx("dac-divider", "dac-divider--gradient-strip", className)}" aria-hidden="true"></div>`
    : `<hr class="${cx("dac-divider", "dac-divider--line", className)}">`;
