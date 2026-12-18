import { pocComputerVisionPage, POC_SECTIONS } from "./poc-computer-vision.js";
import { mountPage } from "../../templates/service-page/service-page.js";
import { initFaq } from "../../organisms/faq/faq.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

/** Mount the page and wire the parts that need JavaScript (footer and FAQ accordions). */
const renderPage = () => {
  const root = mountPage(pocComputerVisionPage());
  initFaq(root);
  return root;
};

export default {
  title: "Pages/PoC Computer Vision",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The **Proof of Concept (PoC) Development in Computer Vision** page, built only from the components in this library, with the original texts of the live site " +
          "(one typo fixed as noted in Figma: “build” in the first FAQ answer). " +
          "Section order: Hero, " +
          POC_SECTIONS.map(([name]) => name).join(", ") +
          ", Footer. Figma 995:5226 (desktop), 998:5423 (mobile); tablet follows the 8-column rules. The header is a work-in-progress placeholder.",
      },
    },
  },
  render: renderPage,
};

export const Desktop = {};
export const Tablet = { globals: tablet };
export const Mobile = { globals: mobile };
