import "@fontsource/nunito-sans/400.css";
import "@fontsource/nunito-sans/600.css";
import "@fontsource/nunito-sans/700.css";
import "../src/tokens/index.css";
import "../src/styles/base.css";
import "../src/docs/story-helpers.css";
import { initReveal } from "../src/utils/reveal.js";

// Design frames from docs/foundations.md (mobile 390, tablet 768, desktop 1440).
const viewports = {
  mobile: { name: "Mobile 390", styles: { width: "390px", height: "844px" }, type: "mobile" },
  tablet: { name: "Tablet 768", styles: { width: "768px", height: "1024px" }, type: "tablet" },
  desktop: { name: "Desktop 1440", styles: { width: "1440px", height: "900px" }, type: "desktop" },
};

// Grid overlay: 12 columns in the page container; CSS hides columns above --grid-cols.
const gridOverlay =
  `<div class="sb-grid-overlay" aria-hidden="true"><div class="dac-container"><div class="dac-grid">` +
  Array.from({ length: 12 }, () => `<div class="sb-grid-overlay__col"></div>`).join("") +
  `</div></div></div>`;

const withGrid = (storyFn, context) => {
  const story = storyFn();
  if (context.globals.gridOverlay !== "on" || context.viewMode !== "story") return story;
  const wrapper = document.createElement("div");
  if (typeof story === "string") wrapper.innerHTML = story;
  else wrapper.appendChild(story);
  wrapper.insertAdjacentHTML("beforeend", gridOverlay);
  return wrapper;
};

// Start scroll reveals ([data-reveal]) after each render. No-op with reduced motion.
const withReveal = (storyFn) => {
  const story = storyFn();
  setTimeout(() => initReveal(document), 0);
  return story;
};

/** @type { import('@storybook/html-vite').Preview } */
const preview = {
  decorators: [withReveal, withGrid],
  globalTypes: {
    gridOverlay: {
      description: "Column grid overlay (4 / 8 / 12 columns)",
      toolbar: {
        title: "Grid",
        icon: "grid",
        items: [
          { value: "off", title: "Grid off" },
          { value: "on", title: "Grid on" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    gridOverlay: "off",
    viewport: { value: "desktop", isRotated: false },
    backgrounds: { value: "light" },
  },
  parameters: {
    layout: "padded",
    viewport: { options: viewports },
    backgrounds: {
      options: {
        light: { name: "Light", value: "#FFFFFF" },
        sunken: { name: "Sunken", value: "#F6F6F7" },
        dark: { name: "Dark", value: "#2D2D2D" },
      },
    },
    controls: {
      expanded: true,
      matchers: { color: /(background|color)$/i },
    },
    docs: {
      toc: { headingSelector: "h2, h3", title: "On this page" },
    },
  },
};

export default preview;
