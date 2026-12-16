import "./service-page.css";
import { siteHeader } from "../../organisms/site-header/site-header.js";
import { breadcrumb } from "../../molecules/breadcrumb/breadcrumb.js";
import { hero } from "../../organisms/hero/hero.js";
import { siteFooter, initSiteFooter } from "../../organisms/site-footer/site-footer.js";

/**
 * Service page template: header, breadcrumb, one hero, any number of sections, footer.
 * Sections are HTML strings from the organisms, in reading order.
 *
 * @param {object} props
 * @param {object} [props.header]      props for siteHeader()
 * @param {Array}  [props.breadcrumb]  breadcrumb items
 * @param {object} [props.hero]        props for hero()
 * @param {string[]} [props.sections]  organism HTML strings
 * @param {object} [props.footer]      props for siteFooter()
 */
export const servicePage = ({ header = {}, breadcrumb: crumbs, hero: heroProps = {}, sections = [], footer = {} } = {}) =>
  `<div class="dac-page">` +
  siteHeader(header) +
  `<main id="main" class="dac-page__main">` +
  breadcrumb(crumbs ? { items: crumbs } : {}) +
  hero(heroProps) +
  sections.join("") +
  `</main>` +
  siteFooter(footer) +
  `</div>`;

/**
 * Render a page into a DOM element and wire the parts that need JavaScript (footer accordion).
 * Storybook and plain HTML previews use this; Astro renders the markup and loads the scripts itself.
 * @param {string} html
 */
export const mountPage = (html) => {
  const root = document.createElement("div");
  root.innerHTML = html;
  initSiteFooter(root);
  return root;
};
