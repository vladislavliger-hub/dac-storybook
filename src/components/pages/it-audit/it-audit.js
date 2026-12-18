import { servicePage } from "../../templates/service-page/service-page.js";
import { asset } from "../../../utils/asset.js";
import { featureTiles, FEATURE_TILES_IT_RISKS, FEATURE_TILES_IT_BENEFITS } from "../../organisms/feature-tiles/feature-tiles.js";
import { workshopCta, WORKSHOP_CTA_IT_CLOUD, WORKSHOP_CTA_IT_SOUNDS_GOOD } from "../../organisms/workshop-cta/workshop-cta.js";
import { expertCta } from "../../organisms/expert-cta/expert-cta.js";
import { processSteps, PROCESS_IT } from "../../organisms/process/process.js";
import { team, TEAM_IT } from "../../organisms/team/team.js";
import { ctaBar, CTA_BAR_IT } from "../../organisms/cta-bar/cta-bar.js";
import { trustedBySplit } from "../../organisms/trusted-by-split/trusted-by-split.js";
import { contactIntro } from "../../organisms/contact-intro/contact-intro.js";

/**
 * Hero as in Figma (980:4715 desktop, 1077:2211 mobile): the full hero without stats and without
 * the eyebrow (hidden in Figma), the photo cropped to its right part (the laptop with the report).
 */
export const IT_AUDIT_HERO = {
  content: "full",
  eyebrow: "",
  title: "End-to-\u2060End DevOps IT Audit",
  highlight: "IT Audit",
  description: "A 2-week deep-dive into your IT infrastructure, deployment pipelines, and operational practices.",
  stats: [],
  cta: { label: "Book your IT audit now", href: "#contact" },
  image: {
    src: asset("hero/devops-it-audit.webp"),
    alt: "Hands on a laptop keyboard; the screen shows a DevOps audit report with a chart",
    kind: "photo",
    position: "100% 50%",
  },
};

export const IT_AUDIT_BREADCRUMB = [{ label: "Home", href: "#" }, { label: "End-to-End DevOps IT Audit" }];

/** Section order of the IT Audit page (Figma 980:4670 desktop, 984:963 mobile). */
export const IT_AUDIT_SECTIONS = [
  ["Hidden risks", () => featureTiles(FEATURE_TILES_IT_RISKS)],
  ["CTA · cloud costs", () => workshopCta(WORKSHOP_CTA_IT_CLOUD)],
  ["What you get", () => featureTiles(FEATURE_TILES_IT_BENEFITS)],
  ["Expert CTA · lower risks", () => expertCta()],
  ["Process", () => processSteps(PROCESS_IT)],
  ["CTA · sounds good", () => workshopCta(WORKSHOP_CTA_IT_SOUNDS_GOOD)],
  ["Team", () => team(TEAM_IT)],
  ["CTA bar · infrastructure assessment", () => ctaBar(CTA_BAR_IT)],
  ["Trusted by", () => trustedBySplit()],
  ["Contact", () => contactIntro()],
];

/** The full End-to-End DevOps IT Audit service page with the content from Figma. */
export const itAuditPage = () =>
  servicePage({
    breadcrumb: IT_AUDIT_BREADCRUMB,
    hero: IT_AUDIT_HERO,
    sections: IT_AUDIT_SECTIONS.map(([, render]) => render()),
  });
