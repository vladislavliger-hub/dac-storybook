import { servicePage } from "../../templates/service-page/service-page.js";
import { asset } from "../../../utils/asset.js";
import { BOT_PHASES } from "../../organisms/hero/hero.js";
import { botTimeline } from "../../organisms/bot-timeline/bot-timeline.js";
import { teamStories } from "../../organisms/team-stories/team-stories.js";
import { quote } from "../../organisms/quote/quote.js";
import { compareTable } from "../../organisms/compare-table/compare-table.js";
import { tileGrid, TILE_GRID_PRESETS } from "../../organisms/tile-grid/tile-grid.js";
import { vetting } from "../../organisms/vetting/vetting.js";
import { responsibilityMatrix } from "../../organisms/responsibility-matrix/responsibility-matrix.js";
import { pricing } from "../../organisms/pricing/pricing.js";
import { certificates } from "../../organisms/certificates/certificates.js";
import { cities } from "../../organisms/cities/cities.js";
import { shortlistForm } from "../../organisms/shortlist-form/shortlist-form.js";
import { ctaBar, CTA_BAR_BOT } from "../../organisms/cta-bar/cta-bar.js";
import { faq, FAQ_BOT } from "../../organisms/faq/faq.js";
import { expert } from "../../organisms/expert/expert.js";

/**
 * Hero as in Figma (1123:4459 desktop, 1123:4506 and 1112:2825 mobile): content full with two plain
 * stats, a secondary button without the arrow and the phase overlay on the photo.
 * Both buttons point to blocks on this page: the closing CTA and the city shortlist form.
 */
export const BOT_HERO = {
  content: "full",
  eyebrow: "Build-Operate-Transfer (BOT) in Poland",
  title: "Build your engineering team in Poland. Own it when you are ready.",
  highlight: "team in Poland",
  description:
    "Build-Operate-Transfer in Poland (BOT): we hire the engineers you approve, employ them and run the team on your product. When you are ready, the team transfers to your company, person by person. You do not need a Polish entity to start.",
  stats: [
    { icon: "", value: "One to three months", label: "First starters" },
    { icon: "", value: "6 of 6", label: "people transferred" },
  ],
  cta: { label: "Book a call", href: "#bot-cta-title" },
  secondaryCta: { label: "Or ask for a free city shortlist", href: "#shortlist-title", arrow: false },
  phases: BOT_PHASES,
  image: {
    src: asset("hero/bot-office.webp"),
    alt: "An open-plan engineering office with rows of desks, monitors and plants by tall windows",
    kind: "photo",
    position: "50% 50%",
  },
};

export const BOT_BREADCRUMB = [{ label: "Home", href: "#" }, { label: "Build-Operate-Transfer (BOT) in Poland" }];

/**
 * Section order of the Build-Operate-Transfer page (Figma 1102:2259 desktop, 1102:2260 mobile).
 * Copy verbatim from the live page https://dac.digital/build-operate-transfer/.
 */
export const BOT_SECTIONS = [
  ["Process · BOT timeline", () => botTimeline()],
  ["Teams built in Poland", () => teamStories()],
  ["Quote", () => quote({ joined: true })],
  ["Compare models", () => compareTable()],
  ["Start options", () => tileGrid({ ...TILE_GRID_PRESETS.startOptions })],
  ["Vetting", () => vetting()],
  ["Who does what · matrix", () => responsibilityMatrix()],
  ["Four commitments", () => tileGrid({ ...TILE_GRID_PRESETS.commitments })],
  ["Pricing", () => pricing()],
  ["Legal frame", () => tileGrid({ ...TILE_GRID_PRESETS.legalFrame })],
  ["Certificates", () => certificates({ title: "Our certifications", showTitle: true })],
  ["Cities", () => cities()],
  ["City shortlist form", () => shortlistForm()],
  ["CTA bar · BOT for manufacturing", () => ctaBar(CTA_BAR_BOT)],
  ["FAQ", () => faq({ title: "Get answers before your first call", highlight: "first call", items: FAQ_BOT, idPrefix: "bot-faq" })],
  [
    "CTA · plan your team",
    () =>
      expert({
        name: "Radosław Szmit",
        role: "Chief Business Officer",
        title: "Plan your team with Radosław Szmit",
        text: "Book a call with Radosław Szmit, our Chief Business Officer. We discuss your goals, the team you need and the city options.",
        buttonLabel: "Book a call",
        buttonHref: "#",
        photo: "expert/radoslaw-szmit.webp",
        photoAlt: "Portrait of Radosław Szmit",
        ground: "default",
        photoColumns: 2,
        ornament: true,
        personBreak: true,
        id: "bot-cta-title",
      }),
  ],
];

/** The full Build-Operate-Transfer page with the content from Figma and the live site. */
export const buildOperateTransferPage = () =>
  servicePage({
    breadcrumb: BOT_BREADCRUMB,
    hero: BOT_HERO,
    sections: BOT_SECTIONS.map(([, render]) => render()),
  });
