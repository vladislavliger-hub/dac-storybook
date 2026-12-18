import { servicePage } from "../../templates/service-page/service-page.js";
import { asset } from "../../../utils/asset.js";
import { introMedia, INTRO_MEDIA_TF } from "../../organisms/intro-media/intro-media.js";
import { awards, AWARDS } from "../../organisms/awards/awards.js";
import { expertCta } from "../../organisms/expert-cta/expert-cta.js";
import { applications, TF_SERVICES, TF_INDUSTRIES, TF_USE_CASES, TF_WHY } from "../../organisms/applications/applications.js";
import { workshopCta } from "../../organisms/workshop-cta/workshop-cta.js";
import { caseStudy, TF_CASE_STUDIES } from "../../organisms/case-study/case-study.js";
import { trustedBy } from "../../organisms/trusted-by/trusted-by.js";
import { techStack } from "../../organisms/tech-stack/tech-stack.js";
import { faq, FAQ_TF } from "../../organisms/faq/faq.js";
import { contactIntro } from "../../organisms/contact-intro/contact-intro.js";

/**
 * Hero as in Figma (990:4958 desktop: Content Full; 1077:2223 mobile: Short with the description):
 * title, description and button, no eyebrow (hidden in Figma) and no stats.
 */
export const TENSORFLOW_HERO = {
  content: "full",
  eyebrow: "",
  title: "TensorFlow Development Services",
  highlight: "TensorFlow",
  description: "TensorFlow is a flexible framework for developing and optimizing custom machine learning models.",
  stats: [],
  cta: { label: "Work with us on TensorFlow Development", href: "#contact" },
  image: {
    src: asset("hero/tensorflow.webp"),
    alt: "A woman at a laptop; on the screen, object segmentation highlights the bicycles in a street scene in green",
    kind: "photo",
    position: "50% 50%",
  },
};

export const TENSORFLOW_BREADCRUMB = [{ label: "Deep Tech", href: "#" }, { label: "TensorFlow Development Services" }];

/** Awards as on the live page: the first title reads "23 Deloitte Fast 50 Central Europe 2023" (Figma 990:5000). */
export const TENSORFLOW_AWARDS = AWARDS.map((item, index) =>
  index === 0 ? { ...item, title: "23 Deloitte Fast 50 Central Europe 2023" } : item,
);

/** Section order of the TensorFlow page (Figma 990:4913 desktop, 993:5123 mobile). Copy verbatim from the live page. */
export const TENSORFLOW_SECTIONS = [
  ["Intro", () => introMedia({ ...INTRO_MEDIA_TF, id: "tf-intro-title" })],
  ["Awards", () => awards({ items: TENSORFLOW_AWARDS })],
  [
    "CTA · talk about your idea",
    () =>
      expertCta({
        name: "Bartosz Malinowski",
        role: "Senior Business Development Manager",
        title: "Let’s talk about your idea!",
        text: "Book a FREE intro call to learn more and see how we can help you build your gaze estimation system.",
        buttonLabel: "Contact us",
        buttonHref: "#contact",
        id: "tf-expert-title",
      }),
  ],
  ["Services", () => applications({ ...TF_SERVICES, lead: "", id: "tf-services-title" })],
  [
    "CTA · hire developers",
    () =>
      workshopCta({
        title: "Hire TensorFlow Developers",
        text: "Build and deploy a PyTorch model with our developers. Get dedicated developers who can plan, execute, and scale PyTorch implementations. Contact us to pick the right fit.",
        buttonLabel: "Meet our TensorFlow experts",
        buttonHref: "#contact",
      }),
  ],
  ["Case studies", () => caseStudy({ ...TF_CASE_STUDIES, id: "tf-cases-title" })],
  ["Industries", () => applications({ ...TF_INDUSTRIES, id: "tf-industries-title" })],
  ["Use cases", () => applications({ ...TF_USE_CASES, lead: "", id: "tf-use-cases-title" })],
  ["Trusted by", () => trustedBy()],
  ["Why DAC.digital", () => applications({ ...TF_WHY, id: "tf-why-title" })],
  ["Tech stack", () => techStack({ id: "tf-tech-stack-title" })],
  ["FAQ", () => faq({ items: FAQ_TF, idPrefix: "tf-faq" })],
  [
    "Contact",
    () =>
      contactIntro({
        title: "Use Our Expertise in TensorFlow Development Services",
        statements: [],
        ground: "default",
      }),
  ],
];

/** The full TensorFlow Development Services page with the content from Figma. */
export const tensorflowPage = () =>
  servicePage({
    breadcrumb: TENSORFLOW_BREADCRUMB,
    hero: TENSORFLOW_HERO,
    sections: TENSORFLOW_SECTIONS.map(([, render]) => render()),
  });
