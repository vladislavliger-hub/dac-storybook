import "./expert-cta.css";
import { eyebrow } from "../../atoms/eyebrow/eyebrow.js";
import { button } from "../../atoms/button/button.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

export const EXPERT_CTA_GROUNDS = ["default", "sunken"];

/**
 * Expert CTA: a short call to action signed by a person, in a card with the DAC ornament clipped
 * in the bottom right corner (Figma IT Audit 980:4824 desktop, 984:1176 mobile).
 * The name and role as one eyebrow line, the H2 (H3 size), an optional short text and the button.
 * Used without text on IT Audit and with a one-line text on TensorFlow (Figma 990:5023 / 993:5177).
 *
 * Desktop: portrait in columns 1 to 2 at the full card height, text from column 3 with 48 px
 * padding, ornament (ink at 6%) past the bottom right corner. Tablet: the same on 8 columns.
 * Mobile: square portrait in columns 1 to 2 with the name next to it, title and button below,
 * a smaller ornament behind them.
 *
 * @param {object} props
 * @param {string} [props.name="Bartosz Malinowski"] shown uppercase in the eyebrow line
 * @param {string} [props.role="Client Advisor"] joined to the name with " · "; together about 40 characters
 * @param {string} [props.title="Lower risks and cut costs today"] H2 in H3 size, 1 line on desktop, no period
 * @param {string} [props.text=""] optional body text under the title, about 120 characters (TensorFlow); empty hides it
 * @param {string} [props.buttonLabel="Book your audit"] primary button, about 25 characters, starts with a verb
 * @param {string} [props.buttonHref="#contact"]
 * @param {string} [props.photo="expert-cta/bartosz-malinowski.webp"] path for asset(); empty hides the portrait
 * @param {string} [props.photoAlt="Portrait of Bartosz Malinowski"]
 * @param {"default"|"sunken"} [props.ground="default"] white section with a #F6F6F7 card (Figma) or sunken section with a white card
 * @param {boolean} [props.ornament=true] DAC ornament clipped in the card corner
 * @param {string} [props.id="expert-cta-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const expertCta = ({
  name = "Bartosz Malinowski",
  role = "Client Advisor",
  title = "Lower risks and cut costs today",
  text = "",
  buttonLabel = "Book your audit",
  buttonHref = "#contact",
  photo = "expert-cta/bartosz-malinowski.webp",
  photoAlt = "Portrait of Bartosz Malinowski",
  ground = "default",
  ornament = true,
  id = "expert-cta-title",
  className = "",
} = {}) =>
  `<section class="${cx(
    "dac-section",
    "dac-expert-cta",
    ground === "sunken" && "dac-section--sunken dac-expert-cta--sunken",
    className,
  )}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  `<article class="${cx("dac-expert-cta__card", !photo && "dac-expert-cta__card--no-photo")}" data-reveal>` +
  (ornament
    ? `<img class="dac-expert-cta__ornament" src="${asset("expert-cta/ornament.svg")}" alt="" width="340" height="340" aria-hidden="true">`
    : "") +
  (photo
    ? `<figure class="dac-expert-cta__photo"><img src="${asset(photo)}" alt="${photoAlt}" width="160" height="160" loading="lazy" decoding="async"></figure>`
    : "") +
  eyebrow({ text: [name, role].filter(Boolean).join(" · "), marker: false, className: "dac-expert-cta__person" }) +
  `<h2 class="dac-expert-cta__title dac-h3" id="${id}">${nbsp(title)}</h2>` +
  (text ? `<p class="dac-expert-cta__text">${text}</p>` : "") +
  (buttonLabel
    ? `<div class="dac-expert-cta__action">${button({ label: buttonLabel, href: buttonHref, kind: "primary" })}</div>`
    : "") +
  `</article>` +
  `</div></div></section>`;
