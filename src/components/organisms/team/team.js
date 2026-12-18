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

/** Members of the IT Audit page (Figma 983:975 desktop, 986:1043 mobile). Portraits are centred in the slot. */
export const TEAM_MEMBERS_IT = [
  {
    name: "Adrian Nicoś",
    bio: "More than 16 years of experience in software design and development. Strong background in the following areas: Design systems, Kubernetes, AWS, Java, DevOps, Team leadership, Clean Code and TDD, Continuous integration and deployment, Agile approach. Passionate about solving technical challenges, particularly those related to system performance.",
    image: asset("team/adrian-nicos.webp"),
    width: 730,
    height: 822,
    focus: "50% 50%",
  },
  {
    name: "Mateusz Mielewczyk",
    bio: "DevOps Engineer focused on Kubernetes-based cluster technologies, always open to different tasks and new challenges. Experienced in working with complex microservice ecosystems and AWS cloud environment.",
    image: asset("team/mateusz-mielewczyk.webp"),
    width: 730,
    height: 973,
    focus: "50% 50%",
  },
  {
    name: "Marek Kobosko",
    bio: "DevOps Engineer with 5 years of corporate experience in system management, solutions automation and pipelines development. Proficient with cloud based systems, networking and architecture maintenance. Fascinated about artificial intelligence solutions.",
    image: asset("team/marek-kobosko.webp"),
    width: 730,
    height: 761,
    focus: "50% 50%",
  },
];

/** Props of the IT Audit team section: 3 vertical cards with a lead, on the sunken ground. */
export const TEAM_IT = {
  title: "Talk to DevOps Experts, not Salespeople",
  lead: "Throughout the IT audit, you’ll work directly with senior DevOps engineers. Experienced, practical, and focused on results.",
  members: TEAM_MEMBERS_IT,
  layout: "columns",
  ground: "sunken",
};

export const TEAM_LAYOUTS = ["rows", "columns"];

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
 * Team: stacked section heading and person cards.
 * rows (Eye Tracking, Figma 918:5249 / 918:5679): desktop 2 x 2 horizontal cards.
 * columns (IT Audit, Figma 983:975 / 986:1043): desktop 3 vertical cards in a row, 4 columns each,
 * portrait on top (10:9) and the bio below.
 * Both: tablet 1 horizontal card per row (keeps the bio above 40 characters per line), mobile stacked.
 *
 * @param {object} props
 * @param {string} [props.title] max 2 lines on desktop, no period
 * @param {string} [props.highlight=""] optional gradient phrase in the title (1 to 3 words)
 * @param {string} [props.lead=""] optional intro under the title
 * @param {Array<object>} [props.members] rows: 2 or 4 members; columns: 3 (or 6) members (see personCard)
 * @param {"rows"|"columns"} [props.layout="rows"] horizontal cards 2 per row, or vertical cards 3 per row (desktop)
 * @param {"default"|"sunken"} [props.ground="default"] white ground with #F6F6F7 cards, or sunken with white cards
 * @param {string} [props.id="team-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const team = ({
  title = "Meet our Team of Computer Vision Experts who Can Build your Eye‑Tracking Software", // U+2011 non-breaking hyphen keeps "Eye-Tracking" on one line
  highlight = "",
  lead = "",
  members = TEAM_MEMBERS,
  layout = "rows",
  ground = "default",
  id = "team-title",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    ground === "sunken" && "dac-section--sunken dac-team--sunken",
    "dac-team",
    layout === "columns" && "dac-team--columns",
    className,
  )}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, highlight, lead, layout: "stacked", id }) +
  `<ul class="dac-team__cards">` +
  members.map(personCard).join("") +
  `</ul>` +
  `</div></div></section>`;
