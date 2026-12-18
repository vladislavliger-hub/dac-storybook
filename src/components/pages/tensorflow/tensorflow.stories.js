import { tensorflowPage, TENSORFLOW_SECTIONS } from "./tensorflow.js";
import { mountPage } from "../../templates/service-page/service-page.js";
import { initFaq } from "../../organisms/faq/faq.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

/** Mount the page and wire the parts that need JavaScript (footer and FAQ accordions). */
const renderPage = () => {
  const root = mountPage(tensorflowPage());
  initFaq(root);
  return root;
};

export default {
  title: "Pages/TensorFlow",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The **TensorFlow Development Services** page, built only from the components in this library, with the original texts of the live site " +
          "(one typo fixed as noted in Figma: “TensorFlow” in the first FAQ answer). " +
          "Section order: Hero, " +
          TENSORFLOW_SECTIONS.map(([name]) => name).join(", ") +
          ", Footer. Figma 990:4913 (desktop), 993:5123 (mobile); tablet follows the 8-column rules. The header is a work-in-progress placeholder.",
      },
    },
  },
  render: renderPage,
};

export const Desktop = {};
export const Tablet = { globals: tablet };
export const Mobile = { globals: mobile };
