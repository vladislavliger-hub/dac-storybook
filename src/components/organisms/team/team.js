import "./team.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { asset } from "../../../utils/asset.js";
import { cx } from "../../../utils/html.js";

/**
 * Default members: the Eye Tracking page (Figma 918:5249). `focus` is the object-position of the
 * portrait crop (the photos are landscape or square, the slot is portrait on desktop).
 */
export const TEAM_MEMBERS = [
  {
    name: "Marek Tatara, PhD",
    bio: "Assistant Professor at Gdańsk University of Technology, AI/ML Expert at M5 Technology, Member of the Polish Society For Measurement, Automatic Control And Robotics. Works on the implementation of both EU-funded and commercial R&amp;D projects from the field of Computer Vision, Machine Learning and Embedded Systems.",
    image: asset("team/marek-tatara.jpg"),
    width: 717,
    height: 478,
    focus: "50% 50%",
    link: { label: "Check the scientific publications", href: "#" },
  },
  {
    name: "Michał Affek",
    bio: "Embedded Machine Learning Researcher at DAC.digital. He is currently enrolled in an industrial PhD programme at the Gdansk University of Technology. His main interests are remote sensing (processing done specifically on satellites), machine learning algorithms for edge devices, and parallel computing.",
    image: asset("team/michal-affek.jpg"),
    width: 744,
    height: 496,
    focus: "77% 50%",
  },
  {
    name: "Michał Kopczyński",
    bio: "Machine learning engineer with over 3 years of experience in the AI industry, with a focus on healthcare and automotive sectors. Currently studying biomedical engineering at Gdańsk University of Technology, with a strong drive for continuous growth in cutting-edge AI technologies and beyond.",
    image: asset("team/michal-kopczynski.jpg"),
    width: 760,
    height: 760,
    focus: "50% 50%",
  },
  {
    name: "Jan Glinko",
    bio: "Jan Glinko Machine Learning Researcher at DAC.digital. He graduated from the Faculty of Electronics, Telecommunications, and Informatics at the Gdansk University of Technology. He is interested in applying synthetic datasets for learning deep neural networks and in learning algorithms to reduce the amount of data required for effective network training.",
    image: asset("team/jan-glinko.jpg"),
    width: 760,
    height: 798,
    focus: "50% 50%",
  },
];

/**
 * Person card: portrait with the name on the photo (H3) and the bio beside it (below on mobile).
 * An optional link sits at the bottom of the bio. The card itself is not a link.
 *
 * @param {object} props
 * @param {string} props.name full name with title, one line
 * @param {string} props.bio about 360 characters
 * @param {string} props.image portrait path from asset()
 * @param {string} [props.alt] defaults to "Portrait of <name>"
 * @param {number} [props.width] intrinsic size of the photo
 * @param {number} [props.height]
 * @param {string} [props.focus="50% 50%"] object-position of the crop, keeps the face in the slot
 * @param {{label: string, href: string}} [props.link] optional link under the bio
 */
export const personCard = ({ name, bio, image, alt, width, height, focus = "50% 50%", link }) =>
  `<li class="dac-team__card" data-reveal>` +
  `<div class="dac-team__photo">` +
  `<img class="dac-team__image" src="${image}" alt="${alt || `Portrait of ${name}`}"` +
  (width ? ` width="${width}" height="${height}"` : "") +
  ` style="--_focus: ${focus}" loading="lazy" decoding="async">` +
  `<h3 class="dac-team__name">${name}</h3>` +
  `</div>` +
  `<div class="dac-team__body">` +
  `<p class="dac-team__bio">${bio}</p>` +
  (link && link.label
    ? `<p class="dac-team__link">${button({ label: link.label, href: link.href, kind: "link" })}</p>`
    : "") +
  `</div>` +
  `</li>`;

/**
 * Team: stacked section heading and person cards. Desktop 2 x 2 horizontal cards,
 * tablet 1 per row (horizontal, keeps the bio above 40 characters per line), mobile stacked.
 * Figma 918:5249 (desktop), 918:5679 (mobile).
 *
 * @param {object} props
 * @param {string} [props.title] max 2 lines on desktop, no period
 * @param {string} [props.highlight=""] optional gradient phrase in the title (1 to 3 words)
 * @param {string} [props.lead=""] optional intro under the title
 * @param {Array<object>} [props.members] 2 or 4 members (see personCard)
 * @param {"default"|"sunken"} [props.ground="default"] white ground with #F6F6F7 cards, or sunken with white cards
 * @param {string} [props.id="team-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const team = ({
  title = "Meet our Team of Computer Vision Experts who Can Build your Eye‑Tracking Software", // U+2011 non-breaking hyphen keeps "Eye-Tracking" on one line
  highlight = "",
  lead = "",
  members = TEAM_MEMBERS,
  ground = "default",
  id = "team-title",
  className = "",
} = {}) =>
  `<section class="${cx("dac-section", ground === "sunken" && "dac-section--sunken dac-team--sunken", "dac-team", className)}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, highlight, lead, layout: "stacked", id }) +
  `<ul class="dac-team__cards">` +
  members.map(personCard).join("") +
  `</ul>` +
  `</div></div></section>`;
