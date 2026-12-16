import "./site-header.css";
import { logo } from "../../atoms/logo/logo.js";
import { button } from "../../atoms/button/button.js";
import { icon } from "../../../utils/icon.js";
import { cx } from "../../../utils/html.js";

/**
 * Site header, WORK IN PROGRESS placeholder (catalogue module `site-header`).
 * The menu, mega menu and mobile menu are not designed yet. This renders the white bar of the
 * navbar (Figma 918:5067 desktop, 918:5552 mobile) with the logo, a work in progress note and
 * the call to action. Do not build the real header from it.
 *
 * @param {object} props
 * @param {string} [props.note="Work in progress: navigation and mega menu are being designed"]
 * @param {{label: string, href: string, kind?: "primary"|"secondary"}|null} [props.cta]
 *   secondary (outline) as in the navbar; null hides it
 * @param {string} [props.logoHref="#"] link of the logo (the home page)
 * @param {string} [props.className=""]
 */
export const siteHeader = ({
  note = "Work in progress: navigation and mega menu are being designed",
  cta = { label: "Contact us", href: "#contact", kind: "secondary" },
  logoHref = "#",
  className = "",
} = {}) =>
  `<header class="${cx("dac-site-header", className)}">` +
  `<div class="dac-container dac-site-header__bar">` +
  `<div class="dac-site-header__logo">${logo({ variant: "dark", href: logoHref })}</div>` +
  (note
    ? `<p class="dac-site-header__wip">${icon("construction", { size: 16 })}<span>${note}</span></p>`
    : "") +
  (cta && cta.label
    ? `<div class="dac-site-header__cta">${button({ label: cta.label, href: cta.href || "#", kind: cta.kind || "secondary" })}</div>`
    : "") +
  `</div></header>`;
