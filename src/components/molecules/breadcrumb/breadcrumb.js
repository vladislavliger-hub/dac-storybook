import "./breadcrumb.css";
import { cx } from "../../../utils/html.js";

/**
 * Breadcrumb band above the hero (Figma 918:5107): #E4E4E4 band, 14 px text, dot separators.
 * The last item is the current page (not a link, aria-current="page").
 *
 * @param {object} props
 * @param {Array<{label: string, href?: string}>} [props.items]
 * @param {string} [props.className=""]
 */
export const breadcrumb = ({
  items = [
    { label: "Our solutions – Deep Tech", href: "#" },
    { label: "Custom AI Eye Tracking Software Development" },
  ],
  className = "",
} = {}) =>
  `<nav class="${cx("dac-breadcrumb", className)}" aria-label="Breadcrumb">` +
  `<div class="dac-container">` +
  `<ol class="dac-breadcrumb__list">` +
  items
    .map((item, index) => {
      const current = index === items.length - 1;
      const content =
        current || !item.href
          ? `<span class="dac-breadcrumb__current"${current ? ' aria-current="page"' : ""}>${item.label}</span>`
          : `<a class="dac-breadcrumb__link" href="${item.href}">${item.label}</a>`;
      return `<li class="dac-breadcrumb__item">${content}</li>`;
    })
    .join("") +
  `</ol></div></nav>`;
