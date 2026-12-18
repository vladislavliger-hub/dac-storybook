import "./cta-bar.css";
import { button } from "../../atoms/button/button.js";
import { cx } from "../../../utils/html.js";

export const CTA_BAR_MODES = ["light", "sunken", "dark"];

/** IT Audit page (Figma 983:1030 desktop, 986:1070 mobile). */
export const CTA_BAR_IT = {
  text: "Not ready for a full audit? Book a 1h infrastructure assessment",
  buttonLabel: "Identify priority areas",
  buttonHref: "#",
  mode: "light",
};

/** Proof of Concept page (Figma 995:5421 desktop, 998:5537 mobile). */
export const CTA_BAR_POC = {
  text: "See how our computer vision expertise can transform your business.",
  buttonLabel: "Computer Vision Services",
  buttonHref: "#",
  mode: "light",
};

/** Build-Operate-Transfer page (Figma 1112:2524 desktop, 1115:2739 mobile). */
export const CTA_BAR_BOT = {
  text: "Build your firmware, AI and IoT team in Poland the same way.",
  buttonLabel: "See BOT for manufacturing",
  buttonHref: "#",
  mode: "light",
};

/**
 * CTA bar: a slim band with one line of P big text and a secondary button that sends the reader
 * to a related offer (Figma IT 983:1030 / 986:1070, PoC 995:5421 / 998:5537, BOT 1112:2524 / 1115:2739).
 * The three pages use the same design; only the text and the button differ.
 * Desktop and tablet: the bar spans the content width, text on the left, button on the right,
 * 32 px padding. Mobile: text above the button, 24 px padding. The section keeps 48 px above and
 * below at every breakpoint (a compact band, not a full section).
 *
 * @param {object} props
 * @param {string} [props.text] one sentence, P big, about 90 characters (2 lines on mobile)
 * @param {string} [props.buttonLabel] secondary button, about 25 characters, starts with a verb
 *   (product names such as "Computer Vision Services" are kept as on the live site)
 * @param {string} [props.buttonHref="#"]
 * @param {"light"|"sunken"|"dark"} [props.mode="light"] light: #F6F6F7 bar on a white section (Figma, all three pages);
 *   sunken: white bar on the sunken ground (derived, for a page where the bar sits between sunken sections);
 *   dark: ink bar with white text (derived)
 * @param {string} [props.className=""]
 */
export const ctaBar = ({
  text = CTA_BAR_IT.text,
  buttonLabel = CTA_BAR_IT.buttonLabel,
  buttonHref = "#",
  mode = "light",
  className = "",
} = {}) => {
  const variant = CTA_BAR_MODES.includes(mode) ? mode : "light";
  return (
    `<section class="${cx(
      "dac-section",
      "dac-cta-bar",
      `dac-cta-bar--${variant}`,
      variant === "sunken" && "dac-section--sunken",
      className,
    )}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<div class="${cx("dac-cta-bar__bar", variant === "dark" && "dac-theme-dark")}" data-reveal>` +
    `<p class="dac-cta-bar__text">${text}</p>` +
    (buttonLabel
      ? `<div class="dac-cta-bar__action">${button({
          label: buttonLabel,
          href: buttonHref || "#",
          kind: "secondary",
          mode: variant === "dark" ? "dark" : "light",
        })}</div>`
      : "") +
    `</div>` +
    `</div></div></section>`
  );
};
