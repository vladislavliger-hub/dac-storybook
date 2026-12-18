import "./expert.css";
import { eyebrow } from "../../atoms/eyebrow/eyebrow.js";
import { button } from "../../atoms/button/button.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

/**
 * Expert: a white card with the expert's portrait and a call to book a consulting call
 * (Figma 918:5364 desktop, 918:5783 mobile). Four text styles only: the name and role as one
 * eyebrow line, the H2 (H3 size), the body text and the button.
 *
 * Desktop: portrait in columns 1 to 3, text from column 4 (`photoColumns: 2`: portrait 1 to 2, text
 * from column 3). Tablet: the same on 8 columns (portrait 1 to 3, text 4 to 8). Mobile: square
 * portrait in columns 1 to 2 with the name next to it, title, text and button below.
 * Optional DAC ornament (ink at 6%) clipped at the right edge of the card, behind the text.
 *
 * @param {object} props
 * @param {string} [props.name="Marek S. Tatara, PhD"] shown uppercase in the eyebrow line
 * @param {string} [props.role="Computer Vision Expert"] joined to the name with " · "; together about 50 characters
 * @param {string} [props.title="New: Computer Vision Consulting!"] H2 (H3 size), max 2 lines
 * @param {string} [props.text] about 220 characters
 * @param {string} [props.buttonLabel="Book a call with me"] about 25 characters, starts with a verb
 * @param {string} [props.buttonHref="#"] link of the primary button
 * @param {string} [props.photo="expert/marek-tatara.jpg"] path for asset(); empty hides the portrait
 * @param {string} [props.photoAlt="Portrait of Marek S. Tatara"]
 * @param {"sunken"|"default"} [props.ground="sunken"] the card is white, so the default ground is sunken;
 *   on a white ground the card turns #F6F6F7
 * @param {boolean} [props.joined=false] no top padding: use it right after a section with the same ground
 *   (in Figma the block follows the Webinar section)
 * @param {2|3} [props.photoColumns=3] desktop portrait width in columns; 2 = narrow portrait, text from
 *   column 3 (BOT page CTA, Figma 1112:2582)
 * @param {boolean} [props.ornament=false] DAC ornament (ink at 6%) clipped at the right of the card (BOT page CTA)
 * @param {boolean} [props.personBreak=false] mobile: name and role on two lines instead of "name · role"
 * @param {string} [props.id="expert-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const expert = ({
  name = "Marek S. Tatara, PhD",
  role = "Computer Vision Expert",
  title = "New: Computer Vision Consulting!",
  text = "Check how vision systems can impact your business. Book a consulting call to learn more and see how we can help you build your gaze estimation system.",
  buttonLabel = "Book a call with me",
  buttonHref = "#",
  photo = "expert/marek-tatara.jpg",
  photoAlt = "Portrait of Marek S. Tatara",
  ground = "sunken",
  joined = false,
  photoColumns = 3,
  ornament = false,
  personBreak = false,
  id = "expert-title",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    ground === "sunken" ? "dac-section--sunken" : "dac-expert--on-default",
    "dac-expert",
    joined && "dac-expert--joined",
    className,
  )}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  `<article class="${cx(
    "dac-expert__card",
    !photo && "dac-expert__card--no-photo",
    photo && photoColumns === 2 && "dac-expert__card--narrow-photo",
    ornament && "dac-expert__card--ornament",
    personBreak && "dac-expert__card--person-break",
  )}" data-reveal>` +
  (ornament
    ? `<img class="dac-expert__ornament" src="${asset("expert/ornament.svg")}" alt="" width="420" height="420" aria-hidden="true">`
    : "") +
  (photo
    ? `<figure class="dac-expert__photo"><img src="${asset(photo)}" alt="${photoAlt}" width="200" height="200" loading="lazy" decoding="async"></figure>`
    : "") +
  eyebrow({
    text:
      name && role
        ? `${name}<span class="dac-expert__separator"> · </span><span class="dac-expert__role">${role}</span>`
        : name || role,
    marker: false,
    className: "dac-expert__person",
  }) +
  `<h2 class="dac-expert__title dac-h3" id="${id}">${nbsp(title)}</h2>` +
  (text ? `<p class="dac-expert__text">${text}</p>` : "") +
  (buttonLabel
    ? `<div class="dac-expert__actions">${button({ label: buttonLabel, href: buttonHref, kind: "primary" })}</div>`
    : "") +
  `</article>` +
  `</div></div></section>`;
