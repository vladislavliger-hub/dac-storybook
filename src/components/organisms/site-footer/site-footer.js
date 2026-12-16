import "./site-footer.css";
import { logo } from "../../atoms/logo/logo.js";
import { icon } from "../../../utils/icon.js";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";

const link = (label, href = "#") => ({ label, href });

/** Link columns (Figma 918:5485, mobile accordion 918:5903). */
export const FOOTER_GROUPS = [
  {
    title: "Company info",
    links: ["About us", "Tech Excellence", "Career", "Affiliate Program", "DACletter", "Contact"].map((label) => link(label)),
  },
  {
    title: "Our expertise",
    links: [
      "Computer Vision Development Services",
      "AI Quality Control Solutions",
      "DevOps",
      "Software Development",
      "Machine Learning",
      "Artificial Intelligence",
      "Embedded Systems",
      "Mobile Development",
    ].map((label) => link(label)),
  },
  {
    title: "Services",
    links: [
      "Custom IoT Development Services",
      "End-to-End Engineering",
      "Dedicated Backend Development Teams",
      "AI-enhanced drone solutions",
      "DevOps services and solutions",
    ].map((label) => link(label)),
  },
  {
    title: "Case studies",
    links: [
      "All-in-one – Systems Integrations for a Custom Auctioning Platform",
      "AI Chatbot to Transform E-commerce Customer Support",
      "Computer Vision Wideo Processing for Trajectory Analysis in Sports",
      "Software Development for Electric Vehicle Charging Stations Platform",
      "Eye-tracking System for In-context Market Research",
      "Data-driven Microservice Platform for African Agricultural Resilience",
      "600x Faster Processing for an Online Construction Documentation System",
    ].map((label) => link(label)),
  },
];

/** Social profiles. The icons are the small raster logos from Figma (no SVG source, not in Lucide). */
export const FOOTER_SOCIALS = [
  { network: "LinkedIn", href: "#", icon: "site-footer/linkedin.png" },
  { network: "YouTube", href: "#", icon: "site-footer/youtube.png" },
  { network: "Clutch", href: "#", icon: "site-footer/clutch.png" },
  { network: "Behance", href: "#", icon: "site-footer/behance.png" },
];

let footerCount = 0;

/**
 * Site footer (catalogue module `site-footer`). Dark ground with a 2 px gradient line on top.
 * Desktop: 4 link columns, then a bottom row (follow us, links, contact, company data).
 * Tablet: 2 link columns. Mobile: the link columns are an accordion (button aria-expanded).
 * The accordion needs initSiteFooter(); without JavaScript every group stays open.
 *
 * @param {object} props
 * @param {Array<{title: string, links: Array<{label: string, href: string}>}>} [props.groups] 4 link columns
 * @param {number[]} [props.open=[0]] accordion groups open at the start on mobile (indexes)
 * @param {Array<{network: string, href: string, icon: string}>} [props.socials]
 * @param {Array<{label: string, href: string}>} [props.links] legal links
 * @param {string[]} [props.address] contact address lines
 * @param {Array<{label: string, value: string}>} [props.companyData]
 * @param {string} [props.className=""]
 */
export const siteFooter = ({
  groups = FOOTER_GROUPS,
  open = [0],
  socials = FOOTER_SOCIALS,
  links = [link("Privacy Policy"), link("Shareholders information"), link("Contact")],
  address = ["Al. Grunwaldzka 472", "80-309 Gdańsk", "Poland"],
  companyData = [
    { label: "Tax No.", value: "5842864488" },
    { label: "Court Registry No.", value: "0001154273" },
    { label: "Registry No.", value: "540914934" },
  ],
  className = "",
} = {}) => {
  const uid = `dac-site-footer-${++footerCount}`;

  const group = ({ title, links: items = [] }, index) => {
    const isOpen = open.includes(index);
    const listId = `${uid}-group-${index + 1}`;
    return (
      `<div class="dac-site-footer__group" data-open="${isOpen}">` +
      `<h3 class="dac-site-footer__heading">` +
      `<span class="dac-site-footer__heading-text">${title}</span>` +
      `<button class="dac-site-footer__toggle" type="button" aria-expanded="${isOpen}" aria-controls="${listId}">` +
      `<span>${title}</span>${icon("chevron-down", { size: 16, className: "dac-site-footer__chevron" })}` +
      `</button></h3>` +
      `<ul class="dac-site-footer__links" id="${listId}">` +
      items.map((item) => `<li><a class="dac-site-footer__link" href="${item.href || "#"}">${item.label}</a></li>`).join("") +
      `</ul></div>`
    );
  };

  return (
    `<footer class="${cx("dac-site-footer dac-theme-dark", className)}" aria-labelledby="${uid}-title">` +
    `<h2 class="dac-visually-hidden" id="${uid}-title">Footer</h2>` +
    `<div class="dac-container">` +
    `<div class="dac-site-footer__brand">${logo({ variant: "light", href: "#" })}</div>` +
    `<nav class="dac-grid dac-site-footer__menu" aria-label="Footer">${groups.map(group).join("")}</nav>` +
    `</div>` +
    `<div class="dac-site-footer__bottom"><div class="dac-container"><div class="dac-grid dac-site-footer__bottom-grid">` +
    `<div class="dac-site-footer__block dac-site-footer__block--follow">` +
    `<h3 class="dac-site-footer__label">Follow us</h3>` +
    `<ul class="dac-site-footer__socials">` +
    socials
      .map(
        (item) =>
          `<li><a class="dac-site-footer__social" href="${item.href || "#"}">` +
          `<img src="${asset(item.icon)}" alt="${item.network}" width="13" height="13"></a></li>`,
      )
      .join("") +
    `</ul></div>` +
    `<div class="dac-site-footer__block dac-site-footer__block--links">` +
    `<h3 class="dac-site-footer__label">Links</h3>` +
    `<ul class="dac-site-footer__list">` +
    links.map((item) => `<li><a class="dac-site-footer__link" href="${item.href || "#"}">${item.label}</a></li>`).join("") +
    `</ul></div>` +
    `<div class="dac-site-footer__block dac-site-footer__block--contact">` +
    `<h3 class="dac-site-footer__label">Contact</h3>` +
    `<address class="dac-site-footer__address">${address.join("<br>")}</address>` +
    `</div>` +
    `<dl class="dac-site-footer__block dac-site-footer__company">` +
    companyData
      .map(
        (item) =>
          `<div class="dac-site-footer__company-item"><dt class="dac-site-footer__label">${item.label}</dt>` +
          `<dd class="dac-site-footer__value">${item.value}</dd></div>`,
      )
      .join("") +
    `</dl>` +
    `</div></div></div>` +
    `</footer>`
  );
};

/**
 * Wire the mobile accordion: each group header is a button with aria-expanded.
 * Safe to call more than once; footers already wired are skipped.
 * @param {ParentNode} [root=document]
 */
export function initSiteFooter(root = document) {
  if (typeof window === "undefined") return;
  root.querySelectorAll(".dac-site-footer:not([data-enhanced])").forEach((footer) => {
    footer.setAttribute("data-enhanced", "");
    footer.querySelectorAll(".dac-site-footer__toggle").forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const next = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", String(next));
        toggle.closest(".dac-site-footer__group")?.setAttribute("data-open", String(next));
      });
    });
  });
}
