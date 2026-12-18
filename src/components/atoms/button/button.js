import "./button.css";
import { arrowShort, sendIcon, spinnerIcon } from "../../../utils/icon.js";
import { cx } from "../../../utils/html.js";

export const BUTTON_KINDS = ["primary", "secondary", "link", "submit"];
export const BUTTON_MODES = ["light", "dark"];
export const BUTTON_STATES = ["default", "hover", "focus", "active", "disabled", "loading"];

/**
 * Button and link. One system for the whole site (docs/buttons.md, Figma 905:4869).
 * Renders <a> when `href` is given (navigation), otherwise <button> (action).
 *
 * @param {object} props
 * @param {string} [props.label="Book a consulting call"] max about 25 characters, starts with a verb
 * @param {string} [props.href=""] navigates when set
 * @param {"primary"|"secondary"|"link"|"submit"} [props.kind="primary"]
 * @param {"light"|"dark"} [props.mode="light"] ground the button sits on
 * @param {"default"|"hover"|"focus"|"active"|"disabled"|"loading"} [props.state="default"]
 *   forces a state for documentation; real :hover, :focus-visible and :active work without it
 * @param {"button"|"submit"|"reset"} [props.type] button type; defaults to "submit" for kind submit
 * @param {boolean} [props.arrow=true] show the short gradient arrow (primary, secondary, link). Per button:
 *   false drops it where the block asks for a plain button (BOT hero "Or ask for a free city shortlist").
 *   Submit keeps its send icon and loading its spinner.
 * @param {string} [props.className=""] extra classes
 */
export const button = ({
  label = "Book a consulting call",
  href = "",
  kind = "primary",
  mode = "light",
  state = "default",
  type,
  arrow = true,
  className = "",
} = {}) => {
  // Links are never disabled (docs/buttons.md, States).
  const forced = kind === "link" && state === "disabled" ? "default" : state;
  const disabled = forced === "disabled";
  const loading = forced === "loading";

  const classes = cx(
    "dac-button",
    `dac-button--${kind}`,
    mode === "dark" && "dac-button--dark",
    forced !== "default" && `is-${forced}`,
    className,
  );

  const iconMarkup = loading
    ? spinnerIcon()
    : kind === "submit"
      ? sendIcon()
      : arrow
        ? arrowShort({ gradient: true })
        : "";
  const inner =
    `<span class="dac-button__label">${label}</span>` +
    (iconMarkup ? `<span class="dac-button__icon" aria-hidden="true">${iconMarkup}</span>` : "");

  if (href) {
    return disabled
      ? `<a class="${classes}" role="link" aria-disabled="true">${inner}</a>`
      : `<a class="${classes}" href="${href}"${loading ? ' aria-busy="true"' : ""}>${inner}</a>`;
  }

  const buttonType = type || (kind === "submit" ? "submit" : "button");
  return `<button class="${classes}" type="${buttonType}"${disabled ? " disabled" : ""}${loading ? ' aria-busy="true"' : ""}>${inner}</button>`;
};
