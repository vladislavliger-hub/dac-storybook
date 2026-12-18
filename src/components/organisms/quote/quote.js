import "./quote.css";
import { asset } from "../../../utils/asset.js";
import { icon } from "../../../utils/icon.js";
import { cx } from "../../../utils/html.js";

/** Portrait on the Build-Operate-Transfer page (Figma 1142:2818), shown with object-fit: cover. */
export const QUOTE_PORTRAIT = {
  src: asset("quote/krzysztof-gola.webp"),
  alt: "Portrait of Krzysztof Gola",
  width: 1000,
  height: 833,
};

/**
 * Quote (testimonial, variant A): a dark card inside the page margins with the portrait running to
 * the card edge, a gradient quote mark, the quote in H3 size (a large quote, not a heading), the name
 * and the role (Figma desktop 1145:2806, card 1142:2817; mobile 1145:2807).
 * Desktop: the card spans 12 columns; portrait in columns 1 to 4 at the full card height, text in
 * columns 6 to 11, 64 px padding top and bottom. Tablet: portrait in columns 1 to 3, text in 4 to 8.
 * Mobile: portrait on top (358 x 320), text below with 32 / 24 px padding, quote in H4 size.
 *
 * @param {object} props
 * @param {string} [props.text] the quote, about 160 characters, without quotation marks
 * @param {string} [props.name="Krzysztof Gola"]
 * @param {string} [props.role="Delivery and transfers lead"] about 40 characters
 * @param {{src: string, alt: string, width?: number, height?: number, position?: string}|null} [props.portrait]
 *   any ratio, cropped with object-fit: cover (position sets object-position); null hides it
 * @param {"sunken"|"light"} [props.ground="sunken"] section ground around the card
 * @param {boolean} [props.joined=false] follows a section on the same ground: no top padding, and the
 *   card sits one heading gap (48 / 40 / 32 px) under the previous block (BOT page: after Team stories)
 * @param {string} [props.className=""]
 */
export const quote = ({
  text = "We agree the exit before anyone starts. Each person transfers with their consent, by one of three legal routes.",
  name = "Krzysztof Gola",
  role = "Delivery and transfers lead",
  portrait = QUOTE_PORTRAIT,
  ground = "sunken",
  joined = false,
  className = "",
} = {}) => {
  const hasPortrait = Boolean(portrait && portrait.src);
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" && "dac-section--sunken",
      "dac-quote",
      joined && "dac-quote--joined",
      className,
    )}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<figure class="${cx("dac-quote__card", "dac-theme-dark", !hasPortrait && "dac-quote__card--no-portrait")}" data-reveal>` +
    (hasPortrait
      ? `<div class="dac-quote__portrait"><img src="${portrait.src}" alt="${portrait.alt || ""}"` +
        (portrait.width ? ` width="${portrait.width}" height="${portrait.height}"` : "") +
        (portrait.position ? ` style="object-position: ${portrait.position}"` : "") +
        ` loading="lazy" decoding="async"></div>`
      : "") +
    `<div class="dac-quote__content">` +
    `<span class="dac-quote__mark">${icon("quote", { size: 48, gradient: true })}</span>` +
    `<blockquote class="dac-quote__text"><p>${text}</p></blockquote>` +
    `<figcaption class="dac-quote__person">` +
    `<span class="dac-quote__name">${name}</span>` +
    (role ? `<span class="dac-quote__role">${role}</span>` : "") +
    `</figcaption>` +
    `</div>` +
    `</figure>` +
    `</div></div></section>`
  );
};
