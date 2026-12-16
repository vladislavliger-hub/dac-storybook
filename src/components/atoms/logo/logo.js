import "./logo.css";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";

const FILES = {
  dark: { src: "brand/logo-dac-black.svg", width: 256, height: 62 },
  light: { src: "brand/logo-dac-white.svg", width: 256, height: 62 },
  mark: { src: "brand/icon-dac.svg", width: 62, height: 62 },
};

/**
 * DAC.digital logo. Use the files as they are: do not recolor or redraw the mark.
 * The pattern inside the mark is always white on every ground: each file has a white disc under it.
 *
 * @param {object} props
 * @param {"dark"|"light"|"mark"} [props.variant="dark"] dark logo for light grounds, light logo for dark grounds, or the icon mark
 * @param {string} [props.href=""] wraps the logo in a link (for example to the home page)
 * @param {string} [props.label="DAC.digital, Infomotion Group"] alternative text
 * @param {string} [props.className=""]
 */
export const logo = ({ variant = "dark", href = "", label = "DAC.digital, Infomotion Group", className = "" } = {}) => {
  const file = FILES[variant] || FILES.dark;
  const img = `<img class="${cx("dac-logo", `dac-logo--${variant}`, className)}" src="${asset(file.src)}" alt="${label}" width="${file.width}" height="${file.height}">`;
  return href ? `<a class="dac-logo-link" href="${href}">${img}</a>` : img;
};
