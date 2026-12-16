// Scroll reveal with Motion (motion.dev, MIT). See docs/motion.md.
// Marks: add data-reveal to a block or item. Each element is revealed once:
// fade in and move up 16 px, 320 ms, 60 ms stagger between items entering together.
// Without JavaScript, or with prefers-reduced-motion: reduce, nothing is hidden or animated.
import { inView } from "motion";
import { animate } from "motion/mini";

const readMs = (styles, name, fallback) => {
  const value = styles.getPropertyValue(name).trim();
  if (!value) return fallback;
  const number = parseFloat(value);
  return value.endsWith("ms") ? number : value.endsWith("s") ? number * 1000 : number;
};

/**
 * Start the scroll reveal for every [data-reveal] element inside root.
 * Safe to call more than once: elements already revealed are skipped.
 * @param {ParentNode} [root=document]
 */
export function initReveal(root = document) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const elements = [
    ...root.querySelectorAll("[data-reveal]:not([data-revealed]):not([data-reveal-pending])"),
  ];
  if (!elements.length) return;

  document.documentElement.classList.add("has-motion");

  const styles = getComputedStyle(document.documentElement);
  const duration = readMs(styles, "--duration-slow", 320) / 1000;
  const stagger = readMs(styles, "--motion-reveal-stagger", 60) / 1000;
  const distance = styles.getPropertyValue("--motion-reveal-distance").trim() || "16px";

  // The element stays hidden by CSS until data-revealed is set, in the same task as
  // the animation starts, so there is no flash. Items entering together are staggered.
  const reveal = (el) => {
    el.setAttribute("data-revealed", "");
    const controls = animate(
      el,
      { opacity: [0, 1], transform: [`translateY(${distance})`, "none"] },
      { duration, ease: [0, 0, 0.2, 1] },
    );
    // Motion leaves the final values inline; remove them so hover transforms (card lift) keep working.
    Promise.resolve(controls?.finished ?? controls).then(() => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
    });
  };

  let queue = [];
  let scheduled = false;
  const flush = () => {
    queue.forEach((el, index) => {
      if (index === 0) reveal(el);
      else setTimeout(() => reveal(el), index * stagger * 1000);
    });
    queue = [];
    scheduled = false;
  };

  elements.forEach((el) => {
    el.setAttribute("data-reveal-pending", "");
    inView(
      el,
      (target) => {
        if (!target.hasAttribute("data-reveal-pending")) return;
        target.removeAttribute("data-reveal-pending");
        queue.push(target);
        if (!scheduled) {
          scheduled = true;
          requestAnimationFrame(flush);
        }
      },
      { amount: 0.2 },
    );
  });
}
