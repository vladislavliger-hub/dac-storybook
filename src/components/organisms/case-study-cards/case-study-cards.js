import "./case-study-cards.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

/**
 * PoC Computer Vision page success stories (Figma 997:5301 desktop, 998:5544 mobile).
 * Tags and titles verbatim from the live page; the titles keep their word joiners (U+2060) after
 * the hyphens so "Ground-Breaking", "Eye-tracking", "In-context" and "At-Home" never break.
 */
export const CASE_CARDS_POC = [
  {
    tags: ["Backend Development", "Computer Vision", "Frontend Development"],
    title: "Gaze Estimation in the Wild. Creating a Ground-\u2060Breaking Eye-\u2060tracking System for In-\u2060context Market Research",
    href: "#",
    image: {
      src: "case-study/eye-tracker-mobile-research.jpg",
      alt: "Gaze estimation demo: webcam view of a face next to a phone screen with the estimated point of gaze",
      width: 640,
      height: 355,
    },
  },
  {
    tags: ["Artificial Intelligence", "Computer Vision", "Machine Learning", "Mobile Development", "UX/UI"],
    title: "At-\u2060Home Rehabilitation and Physical Therapy Scaled Up with Computer Vision Engineering",
    href: "#",
    image: {
      src: "case-study/at-home-rehabilitation.webp",
      alt: "A man doing a lunge in a gym with a pose estimation skeleton drawn over his body",
      width: 671,
      height: 442,
    },
  },
  {
    tags: ["Computer Vision", "Machine Learning", "Mobile Development"],
    title: "Video Processing and Rendering Software for a Trajectory Analysis Football Training App",
    href: "#",
    image: {
      src: "case-study/football-trajectory-analysis.webp",
      alt: "A player kicks a ball toward a goal, with the ball trajectory traced and speed and accuracy scores",
      width: 760,
      height: 428,
    },
  },
];

/**
 * One case study card: cover photo, tags (label style, joined by a middle dot) and an H3 title.
 * With href the title link covers the whole card (one link per card, the title is its name).
 *
 * @param {object} props
 * @param {{src: string, alt: string, width?: number, height?: number}} props.image src relative to public/img
 * @param {string[]} [props.tags=[]] service tags, 2 recommended (Figma note), shown in one line group
 * @param {string} props.title H3 at H4 size, 2 lines recommended
 * @param {string} [props.href=""] case study URL; empty renders a card without a link
 */
export const caseStudyCard = ({ image, tags = [], title, href = "" }) =>
  `<article class="${cx("dac-case-cards__card", href && "dac-case-cards__card--link")}">` +
  `<div class="dac-case-cards__media">` +
  `<img class="dac-case-cards__image" src="${asset(image.src)}" alt="${image.alt || ""}"` +
  (image.width ? ` width="${image.width}" height="${image.height}"` : "") +
  ` loading="lazy" decoding="async">` +
  `</div>` +
  `<div class="dac-case-cards__body">` +
  (tags.length ? `<p class="dac-case-cards__tags">${tags.join(" · ")}</p>` : "") +
  `<h3 class="dac-case-cards__title">` +
  (href ? `<a class="dac-case-cards__link" href="${href}">${nbsp(title)}</a>` : nbsp(title)) +
  `</h3>` +
  `</div>` +
  `</article>`;

/**
 * Case study cards: an H2 and three cards of 4 columns each (PoC Computer Vision "Read Our
 * Clients’ Computer Vision Success Stories", Figma 997:5301 desktop, 998:5544 mobile).
 * Desktop: 3 per row. Tablet: 2 per row. Mobile: 1 per row.
 * Card: cover photo at 1200 x 680 (object-fit cover), white body with tags and the title.
 * The whole card is a link; on hover it lifts 2 px and its outline darkens (reduced motion: outline only).
 *
 * @param {object} props
 * @param {string} [props.title="Read Our Clients’ Computer Vision Success Stories"] H2, 1 line on desktop, no period
 * @param {string} [props.highlight=""] optional gradient phrase of the title (1 to 3 words)
 * @param {Array<{image: object, tags: string[], title: string, href: string}>} [props.items=CASE_CARDS_POC] 3 or 6 cards
 * @param {"sunken"|"default"} [props.ground="sunken"] white cards on #F6F6F7 (Figma), or #F6F6F7 cards on white
 * @param {string} [props.id="case-cards-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const caseStudyCards = ({
  title = "Read Our Clients’ Computer Vision Success Stories",
  highlight = "",
  items = CASE_CARDS_POC,
  ground = "sunken",
  id = "case-cards-title",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    ground === "sunken" ? "dac-section--sunken" : "dac-case-cards--on-default",
    "dac-case-cards",
    className,
  )}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, highlight, lead: "", layout: "stacked", id, className: "dac-case-cards__heading" }) +
  `<ul class="dac-case-cards__list">` +
  items.map((item) => `<li class="dac-case-cards__item" data-reveal>${caseStudyCard(item)}</li>`).join("") +
  `</ul>` +
  `</div></div></section>`;
