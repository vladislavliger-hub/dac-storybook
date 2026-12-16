import "./foundations.css";
import { icon } from "../../utils/icon.js";
import { highlight, nbsp } from "../../utils/html.js";
import { eyebrow } from "../../components/atoms/eyebrow/eyebrow.js";
import { button } from "../../components/atoms/button/button.js";
import { stat } from "../../components/molecules/stat/stat.js";
import { divider } from "../../components/atoms/divider/divider.js";

const item = (verdict, title, example, note = "") => `
  <div class="sb-dodont__item">
    <p class="sb-dodont__verdict sb-dodont__verdict--${verdict}">
      ${icon(verdict === "do" ? "circle-check" : "circle-x", { size: 20 })}${verdict === "do" ? "Do" : "Don't"}: ${title}
    </p>
    <div class="sb-dodont__example">${example}</div>
    ${note ? `<p class="sb-note">${note}</p>` : ""}
  </div>`;

export default {
  title: "Foundations/Gradient",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "The brand gradient (`--gradient-brand`, 120deg, #FF5308 to #FF27B8) is an **accent only**: heading highlight, strips, eyebrow markers, the button outline and arrow, icon strokes. " +
          "Never a background for text and never a full section background.",
      },
    },
  },
};

export const Do = {
  name: "Where to use it",
  render: () => `
    <div class="sb-dodont">
      ${item("do", "heading highlight", `<h2 class="dac-h2">${nbsp(highlight("Custom AI Eye Tracking Software Development", "AI Eye Tracking"))}</h2>`, "One phrase of 1 to 3 words in an H1 or H2 (28 px and larger). One highlighted heading per screen.")}
      ${item("do", "strip", `${divider({ kind: "gradient-strip" })}<p class="dac-p" style="margin-top: var(--space-4)">A 6 to 8 px bar at the top edge of the hero and dark panels.</p>`)}
      ${item("do", "eyebrow marker", eyebrow({ text: "Deep Tech · Computer Vision" }), "The short bar before an eyebrow label. The label itself stays ink.")}
      ${item("do", "button outline and arrow", `<div class="sb-row">${button({ href: "#" })}${button({ kind: "link", label: "Check the scientific publications", href: "#" })}</div>`)}
      ${item("do", "icon stroke", stat(), "Stat and feature icons may use the gradient on the stroke.")}
    </div>`,
};

export const Dont = {
  name: "Where not to use it",
  render: () => `
    <div class="sb-dodont">
      ${item("dont", "gradient behind text", `<div style="background: var(--gradient-brand); padding: var(--space-5); color: var(--color-white)"><p class="dac-p">White body text on the gradient is 3.23:1 and fails WCAG AA.</p></div>`)}
      ${item("dont", "gradient on small text", `<p class="dac-label dac-highlight" style="display: inline">Deep Tech · Computer Vision</p><br><br><p class="dac-p"><span class="dac-highlight">Read the full case study</span></p>`, "No gradient on eyebrows, captions, button labels or text under 24 px.")}
      ${item("dont", "more than one highlight", `<h2 class="dac-h2"><span class="dac-highlight">Custom AI</span> Eye Tracking <span class="dac-highlight">Software</span> Development</h2>`, "One highlighted phrase per heading, one highlighted heading per screen.")}
      ${item("dont", "gradient text inside a gradient area", `<div style="background: var(--gradient-brand); padding: var(--space-5)"><h2 class="dac-h2"><span class="dac-highlight">Gaze Estimation</span></h2></div>`)}
      ${item("dont", "full section background", `<div style="background: var(--gradient-brand); min-height: 120px"></div>`, "The gradient is never a full section background. Use the light, sunken or dark ground.")}
      ${item("dont", "button on the gradient", `<div style="background: var(--gradient-brand); padding: var(--space-5)">${button({ href: "#" })}</div>`, "Never put a button on the gradient.")}
    </div>`,
  parameters: {
    a11y: { test: "off" },
    docs: { description: { story: "These examples break the rules on purpose." } },
  },
};
