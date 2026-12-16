import { servicePage } from "../../templates/service-page/service-page.js";
import { asset } from "../../../utils/asset.js";
import { intro } from "../../organisms/intro/intro.js";
import { trustedBy } from "../../organisms/trusted-by/trusted-by.js";
import { devices } from "../../organisms/devices/devices.js";
import { benefits } from "../../organisms/benefits/benefits.js";
import { capabilities } from "../../organisms/capabilities/capabilities.js";
import { caseStudy } from "../../organisms/case-study/case-study.js";
import { applications } from "../../organisms/applications/applications.js";
import { team } from "../../organisms/team/team.js";
import { certificates } from "../../organisms/certificates/certificates.js";
import { processSteps } from "../../organisms/process/process.js";
import { workshopCta } from "../../organisms/workshop-cta/workshop-cta.js";
import { awards } from "../../organisms/awards/awards.js";
import { webinar } from "../../organisms/webinar/webinar.js";
import { expert } from "../../organisms/expert/expert.js";
import { techStack } from "../../organisms/tech-stack/tech-stack.js";
import { contact } from "../../organisms/contact/contact.js";

/** Section order of the approved Eye Tracking service page (Figma 870:10335 / 870:10717). */
export const EYE_TRACKING_SECTIONS = [
  ["Intro", () => intro()],
  ["Trusted by", () => trustedBy()],
  ["Devices", () => devices()],
  ["Benefits", () => benefits()],
  ["Capabilities", () => capabilities()],
  ["Case study", () => caseStudy()],
  ["Applications", () => applications()],
  ["Team", () => team()],
  ["Certificates", () => certificates()],
  ["Process", () => processSteps()],
  ["Workshop CTA", () => workshopCta()],
  ["Awards", () => awards()],
  ["Webinar", () => webinar()],
  ["Expert", () => expert({ joined: true })],
  ["Tech stack", () => techStack()],
  ["Contact", () => contact()],
];

/**
 * Hero as in Figma: content short; the photo on desktop (870:10335) and a colored cover on
 * mobile and tablet (870:10717, variant A). The cover is a placeholder from another case
 * until the page gets its own gradient cover.
 */
export const EYE_TRACKING_HERO = {
  content: "short",
  imageMobile: { src: asset("hero/ai-defect-detection.webp"), kind: "cover" },
};

/** The full Eye Tracking service page with the content from Figma. */
export const eyeTrackingPage = () =>
  servicePage({ hero: EYE_TRACKING_HERO, sections: EYE_TRACKING_SECTIONS.map(([, render]) => render()) });
