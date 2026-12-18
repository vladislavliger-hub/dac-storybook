import { servicePage } from "../../templates/service-page/service-page.js";
import { asset } from "../../../utils/asset.js";
import { applications, POC_WHY, POC_WHAT_WE_DO, POC_SERVICES } from "../../organisms/applications/applications.js";
import { workshopCta } from "../../organisms/workshop-cta/workshop-cta.js";
import { ctaBar } from "../../organisms/cta-bar/cta-bar.js";
import { caseStudyCards, CASE_CARDS_POC } from "../../organisms/case-study-cards/case-study-cards.js";
import { faq, FAQ_POC } from "../../organisms/faq/faq.js";
import { contactIntro } from "../../organisms/contact-intro/contact-intro.js";

/**
 * Hero as in Figma (995:5271 desktop, 1077:2235 mobile: Content Short with "Show description"):
 * rendered as content full without stats, which shows the description and lets the photo
 * stretch to the text height like the Figma instance. No eyebrow (hidden in Figma).
 */
export const POC_HERO = {
  content: "full",
  eyebrow: "",
  title: "Proof of Concept (PoC) Development in Computer Vision",
  highlight: "Computer Vision",
  description:
    "Computer vision projects can be complex and require significant investment. That’s why it’s a good idea to start with a proof of concept to quickly ensure that our idea is technologically feasible.",
  stats: [],
  cta: { label: "Let’s Build PoC", href: "#contact" },
  image: {
    src: asset("hero/poc-computer-vision.webp"),
    alt: "Hotel lobby camera view: three people marked Guest 04, Guest 07 and Guest 09 with yellow detection boxes",
    kind: "photo",
    position: "40% 50%",
  },
};

export const POC_BREADCRUMB = [
  { label: "Deep Tech", href: "#" },
  { label: "Proof of Concept (PoC) Development in Computer Vision" },
];

/** Section order of the PoC page (Figma 995:5226 desktop, 998:5423 mobile). Copy verbatim from the live page. */
export const POC_SECTIONS = [
  ["Why start with PoC", () => applications({ ...POC_WHY, id: "poc-why-title" })],
  [
    "CTA · partner",
    () =>
      workshopCta({
        title: "Looking for a partner to create a computer vision project? See what we can do for you.",
        text: "",
        buttonLabel: "Contact Us",
        buttonHref: "#contact",
      }),
  ],
  ["What we do", () => applications({ ...POC_WHAT_WE_DO, id: "poc-what-we-do-title" })],
  [
    "CTA bar · computer vision services",
    () =>
      ctaBar({
        text: "See how our computer vision expertise can transform your business.",
        buttonLabel: "Computer Vision Services",
        buttonHref: "#",
        mode: "light",
      }),
  ],
  ["Success stories", () => caseStudyCards({ items: CASE_CARDS_POC, id: "poc-cases-title" })],
  ["Services offered", () => applications({ ...POC_SERVICES, id: "poc-services-title" })],
  ["FAQ", () => faq({ items: FAQ_POC, idPrefix: "poc-faq" })],
  [
    "Contact",
    () =>
      contactIntro({
        title: "Start Your Computer Vision Journey with Us and Build a Proof of Concept",
        lead: "Start your project by validating its feasibility and technological approach through a PoC. Consult our experts and create a roadmap for your project. Contact us and tell us what you need.",
        statements: [],
        ground: "default",
      }),
  ],
];

/** The full PoC Development in Computer Vision page with the content from Figma. */
export const pocComputerVisionPage = () =>
  servicePage({
    breadcrumb: POC_BREADCRUMB,
    hero: POC_HERO,
    sections: POC_SECTIONS.map(([, render]) => render()),
  });
