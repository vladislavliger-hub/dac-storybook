import { itAuditPage, IT_AUDIT_SECTIONS } from "./it-audit.js";
import { mountPage } from "../../templates/service-page/service-page.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Pages/IT Audit",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The **End-to-End DevOps IT Audit** service page, built only from the components in this library, with the original texts of the live site " +
          "(two typos fixed as noted in Figma: “Strategic Report”, “components”). " +
          "Section order: Hero, " +
          IT_AUDIT_SECTIONS.map(([name]) => name).join(", ") +
          ", Footer. Figma 980:4670 (desktop), 984:963 (mobile); tablet follows the 8-column rules. The header is a work-in-progress placeholder.",
      },
    },
  },
  render: () => mountPage(itAuditPage()),
};

export const Desktop = {};
export const Tablet = { globals: tablet };
export const Mobile = { globals: mobile };
