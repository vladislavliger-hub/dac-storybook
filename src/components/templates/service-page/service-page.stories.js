import { servicePage, mountPage } from "./service-page.js";
import { asset } from "../../../utils/asset.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";
import { intro } from "../../organisms/intro/intro.js";
import { benefits } from "../../organisms/benefits/benefits.js";
import { caseStudy } from "../../organisms/case-study/case-study.js";
import { workshopCta } from "../../organisms/workshop-cta/workshop-cta.js";
import { contact } from "../../organisms/contact/contact.js";

const minimal = () =>
  servicePage({
    hero: {
      content: "short",
      image: {
        src: asset("hero/ai-defect-detection.webp"),
        alt: "Washers on a production line; one is magnified and marked damage detected",
        kind: "cover",
      },
    },
    sections: [intro(), benefits(), caseStudy(), workshopCta(), contact()],
  });

export default {
  title: "Templates/Service page",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: [
          "The skeleton of every service page: **header → breadcrumb → hero → sections → contact → footer**.",
          "",
          "How to build a page:",
          "1. One hero. Use `content: \"full\"` when the page has key numbers, `\"short\"` otherwise. Photos and gradient covers both work; no color overlays.",
          "2. Add sections from **Organisms** in any order. Alternate grounds (white, sunken, dark) and never put two dark sections next to each other.",
          "3. Put the Workshop CTA or the Expert block in the second half, and finish with Contact.",
          "4. Do not override spacing, colors or fonts inside a block; ask for a new variant instead.",
          "",
          "This story is a minimal service page with five sections. **Pages / Eye Tracking** is the full reference page.",
        ].join("\n"),
      },
    },
  },
  render: () => mountPage(minimal()),
};

export const Minimal = {};
export const MinimalTablet = { name: "Minimal · Tablet", globals: tablet };
export const MinimalMobile = { name: "Minimal · Mobile", globals: mobile };
