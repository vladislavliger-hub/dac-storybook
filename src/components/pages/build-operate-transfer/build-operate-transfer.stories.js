import { buildOperateTransferPage, BOT_SECTIONS } from "./build-operate-transfer.js";
import { mountPage } from "../../templates/service-page/service-page.js";
import { initFaq } from "../../organisms/faq/faq.js";
import { initBotTimeline } from "../../organisms/bot-timeline/bot-timeline.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

/** Mount the page and wire the parts that need JavaScript (footer and FAQ accordions, the scroll timeline). */
const renderPage = () => {
  const root = mountPage(buildOperateTransferPage());
  initFaq(root);
  // The timeline measures its position on the page, so it starts once the story is in the document.
  setTimeout(() => initBotTimeline(root), 0);
  return root;
};

export default {
  title: "Pages/Build-Operate-Transfer",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The **Build-Operate-Transfer (BOT) in Poland** page, built only from the components in this library, with the original texts of the live site. " +
          "Section order: Hero (with the phase overlay), " +
          BOT_SECTIONS.map(([name]) => name).join(", ") +
          ", Footer. The timeline advances with the scroll (Replay restarts it); the FAQ opens one answer at a time. " +
          "The shortlist form is the visual spec for the embedded HubSpot form (see Organisms/Shortlist form). " +
          "Figma 1102:2259 (desktop), 1102:2260 (mobile); tablet follows the 8-column rules. The header is a work-in-progress placeholder.",
      },
    },
  },
  render: renderPage,
};

export const Desktop = {};
export const Tablet = { globals: tablet };
export const Mobile = { globals: mobile };
