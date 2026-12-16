import "./foundations.css";
import "../../components/atoms/input/input.css";
import tags from "lucide-static/tags.json";
import { icon, iconNames } from "../../utils/icon.js";
import { copyText } from "../story-helpers.js";

const SIZES = [16, 20, 24, 32];

const sizesDemo = (name, gradient = false) =>
  `<div class="sb-icons__sizes">` +
  SIZES.map((size) => `<div class="sb-icons__size">${icon(name, { size, gradient })}<span>${size} px</span></div>`).join("") +
  `</div>`;

export default {
  title: "Foundations/Icons",
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "One line library for the whole site: **Lucide** (lucide.dev, ISC license, free for commercial use; notice in `THIRD_PARTY_NOTICES.md`). " +
          "Use the helper `icon(name, { size, gradient, className, label })` from `src/utils/icon.js`: it inlines the SVG from `lucide-static` with a **2 px stroke at every size** " +
          "(absolute stroke width), round caps and joins, no fills, `currentColor` or the brand gradient. Sizes: 16 (inline, buttons), 20, 24 (default), 32 (feature and stat icons). " +
          "In Astro use `@lucide/astro` with `stroke-width=\"2\"` and `absoluteStrokeWidth`, or the same inline SVGs.",
      },
    },
  },
};

export const StrokeAndSizes = {
  name: "Stroke and sizes",
  render: () => `
    <div class="sb-stack">
      <div>
        <p class="sb-title">currentColor</p>
        ${sizesDemo("scan-eye")}
      </div>
      <div>
        <p class="sb-title">Brand gradient on the stroke (accent icons: stats, features)</p>
        ${sizesDemo("scan-eye", true)}
      </div>
      <pre class="sb-code" style="white-space: pre-wrap">import { icon } from "../utils/icon.js";

icon("scan-eye");                              // 24 px, currentColor, aria-hidden
icon("ScanEye", { size: 32, gradient: true }); // PascalCase works too
icon("search", { size: 16, label: "Search" }); // meaningful icon with an accessible name</pre>
      <ul class="dac-p" style="padding-left: 1.2em; display: grid; gap: var(--space-2); max-width: 75ch">
        <li>The stroke is 2 px on screen at every size, so 16 px and 32 px icons look like one family.</li>
        <li>Decorative icons are hidden from screen readers. Pass <code class="sb-code">label</code> only when the icon carries meaning on its own.</li>
        <li>One library only. Old detailed icons stay as small illustrations where they are; no new ones are drawn in that style.</li>
      </ul>
    </div>`,
};

export const Gallery = {
  name: "All icons",
  render: () => {
    const root = document.createElement("div");
    root.className = "sb-icons";
    root.innerHTML = `
      <div class="sb-icons__toolbar">
        <label class="sb-icons__search">
          <span class="dac-visually-hidden">Search icons</span>
          <input class="dac-input" type="search" placeholder="Search ${iconNames.length} icons by name or tag (eye, ai, chart, arrow...)" autocomplete="off">
        </label>
        <span class="sb-icons__count" aria-live="polite"></span>
      </div>
      <p class="sb-note" style="margin-block-end: var(--space-4)">Click an icon to copy its name, then use it as <code class="sb-code">icon("name")</code>.</p>
      <ul class="sb-icons__grid">
        ${iconNames
          .map(
            (name) =>
              `<li class="sb-icons__item" data-name="${name}"><button class="sb-icons__button" type="button" data-name="${name}" title="Copy ${name}">${icon(name)}<span>${name}</span></button></li>`,
          )
          .join("")}
      </ul>`;

    const field = root.querySelector("input");
    const count = root.querySelector(".sb-icons__count");
    const items = [...root.querySelectorAll(".sb-icons__item")];
    const haystack = new Map(items.map((li) => [li, `${li.dataset.name} ${(tags[li.dataset.name] || []).join(" ")}`.toLowerCase()]));

    const update = () => {
      const terms = field.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let shown = 0;
      items.forEach((li) => {
        const match = terms.every((term) => haystack.get(li).includes(term));
        li.hidden = !match;
        if (match) shown++;
      });
      count.textContent = `${shown} of ${items.length} icons`;
    };
    field.addEventListener("input", update);
    update();

    let toast;
    root.addEventListener("click", async (event) => {
      const target = event.target.closest(".sb-icons__button");
      if (!target) return;
      const ok = await copyText(target.dataset.name);
      root.querySelectorAll(".is-copied").forEach((el) => el.classList.remove("is-copied"));
      target.classList.add("is-copied");
      toast?.remove();
      toast = document.createElement("div");
      toast.className = "sb-toast";
      toast.setAttribute("role", "status");
      toast.textContent = ok ? `Copied "${target.dataset.name}"` : `Copy failed: ${target.dataset.name}`;
      document.body.appendChild(toast);
      setTimeout(() => toast?.remove(), 1600);
    });

    return root;
  },
};
