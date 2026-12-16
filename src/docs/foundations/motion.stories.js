import "./foundations.css";
import { button } from "../../components/atoms/button/button.js";
import { icon } from "../../utils/icon.js";
import { initReveal } from "../../utils/reveal.js";

const TOKENS = [
  ["--duration-fast", "120 ms", "color, opacity"],
  ["--duration-base", "180 ms", "glow, arrow shift, small moves"],
  ["--duration-slow", "320 ms", "reveals, panels"],
  ["--ease-standard", "cubic-bezier(0.2, 0, 0, 1)", "most transitions"],
  ["--ease-out", "cubic-bezier(0, 0, 0.2, 1)", "elements entering"],
  ["--motion-arrow-shift", "4 px (0 with reduced motion)", "button and link arrow on hover"],
  ["--motion-press-scale", "0.97 (1 with reduced motion)", "primary button press"],
  ["--motion-lift", "-2 px (0 with reduced motion)", "card with a link on hover"],
  ["--motion-reveal-distance", "16 px (0 with reduced motion)", "scroll reveal"],
  ["--motion-reveal-stagger", "60 ms", "delay between items revealed together"],
];

const tile = (title, text, name) => `
  <div class="sb-card" data-reveal>
    ${icon(name, { size: 32, gradient: true })}
    <p class="dac-h5" style="margin-block: var(--space-4) var(--space-2)">${title}</p>
    <p class="dac-p">${text}</p>
  </div>`;

export default {
  title: "Foundations/Motion",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "CSS transitions with motion tokens for every state change (hover, focus, press); **Motion** (motion.dev, MIT) `inView` and `animate` for scroll reveals. " +
          "Animate only opacity and transform (and box-shadow for the button glow). Everything respects `prefers-reduced-motion`. See **Docs / Motion**.",
      },
    },
  },
};

export const Tokens = {
  render: () =>
    `<table class="sb-table"><thead><tr><th>Token</th><th>Value</th><th>Use</th></tr></thead><tbody>` +
    TOKENS.map(([name, value, use]) => `<tr><td><code>${name}</code></td><td>${value}</td><td>${use}</td></tr>`).join("") +
    `</tbody></table>`,
};

export const HoverAndPress = {
  name: "Hover and press (live)",
  render: () => `
    <div class="sb-stack">
      <p class="sb-note">Hover, press and Tab through these. With reduced motion the arrow does not move and there is no scale or lift.</p>
      <div class="sb-row">
        ${button({ href: "#" })}
        ${button({ kind: "secondary", label: "Read the full case study", href: "#" })}
        ${button({ kind: "link", label: "Check the scientific publications", href: "#" })}
      </div>
      <a class="sb-card" href="#">
        <p class="dac-h5">Card with a link</p>
        <p class="dac-p" style="margin-top: var(--space-2)">Lifts 2 px and the outline gets darker on hover.</p>
      </a>
    </div>`,
};

export const ScrollReveal = {
  name: "Scroll reveal (live)",
  render: () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <p class="sb-note">Scroll down. Each card fades in and moves up 16 px once (320 ms, 60 ms stagger). Without JavaScript or with reduced motion the cards are simply visible.</p>
      <div class="sb-reveal-spacer">Scroll</div>
      <div class="sb-reveal-list">
        ${tile("Healthcare and Diagnostics", "Track eye position and eye movement for patient monitoring, cognitive assessment, and disease detection.", "heart-pulse")}
        ${tile("Training and e-Learning", "Keep an eye on student and employee engagement and create an immersive experience.", "graduation-cap")}
        ${tile("Retail and eCommerce", "Build a real-time gaze tracking for in-store and online shopper behavior and customer experience.", "shopping-cart")}
        ${tile("Security and safety", "Design eye tracking and facial recognition systems that detect substance abuse or inspect driver’s focus and gaze behavior.", "shield-check")}
      </div>
      <div class="sb-reveal-spacer">End</div>
      <pre class="sb-code" style="white-space: pre-wrap">import { initReveal } from "../utils/reveal.js";

// Mark blocks or items with data-reveal, then once per page:
initReveal(); // uses Motion inView + animate, skips everything with reduced motion</pre>`;
    setTimeout(() => initReveal(root), 0);
    return root;
  },
};
