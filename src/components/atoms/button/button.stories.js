import { button, BUTTON_KINDS, BUTTON_MODES, BUTTON_STATES } from "./button.js";
import { ground, onDark } from "../../../docs/story-helpers.js";

export default {
  title: "Atoms/Button",
  tags: ["autodocs"],
  render: (args) => button(args),
  args: {
    label: "Book a consulting call",
    href: "",
    kind: "primary",
    mode: "light",
    state: "default",
  },
  argTypes: {
    label: { control: "text", description: "Max about 25 characters, one line, starts with a verb" },
    href: { control: "text", description: "When set, renders an `<a>` (navigation); otherwise a `<button>` (action)" },
    kind: { control: "inline-radio", options: BUTTON_KINDS },
    mode: { control: "inline-radio", options: BUTTON_MODES, description: "Ground the button sits on" },
    state: {
      control: "select",
      options: BUTTON_STATES,
      description: "Forces a state for documentation. Real hover, keyboard focus and press work without it.",
    },
    type: { control: "inline-radio", options: ["button", "submit", "reset"] },
    className: { control: "text" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "One button system for the whole site: **primary**, **secondary**, **link** and **submit**, on light and dark grounds. " +
          "Pill, 48 px, 14 px bold label, 1 px gradient outline, glow, short gradient arrow. " +
          "Rules: one primary per block, labels start with a verb, `<a>` to navigate and `<button>` to act, never on the gradient. " +
          "See **Docs / Buttons** and Figma node 905:4869. Catalogue module: `button`.",
      },
    },
  },
};

export const Primary = {};

export const PrimaryDark = {
  name: "Primary (dark)",
  args: { mode: "dark" },
  decorators: [onDark],
};

export const Secondary = {
  args: { kind: "secondary", label: "Read the full case study" },
};

export const SecondaryDark = {
  name: "Secondary (dark)",
  args: { kind: "secondary", mode: "dark", label: "Read the full case study" },
  decorators: [onDark],
};

export const Link = {
  args: { kind: "link", label: "Check the scientific publications", href: "#" },
};

export const LinkDark = {
  name: "Link (dark)",
  args: { kind: "link", mode: "dark", label: "Check the scientific publications", href: "#" },
  decorators: [onDark],
};

export const Submit = {
  args: { kind: "submit", label: "Submit" },
};

export const SubmitLoading = {
  name: "Submit (loading)",
  args: { kind: "submit", label: "Submit", state: "loading" },
};

export const PrimaryAndSecondary = {
  name: "Primary with secondary",
  render: () =>
    `<div class="sb-row">${button({ label: "Book a consulting call", href: "#" })}${button({
      kind: "secondary",
      label: "Read the full case study",
      href: "#",
    })}</div>`,
  parameters: {
    docs: { description: { story: "A second action next to a primary is secondary or a link, never a second primary." } },
  },
};

const COLUMNS = [
  ["Default", "default"],
  ["Hover", "hover"],
  ["Focus", "focus"],
  ["Active · Loading", "active"],
  ["Disabled", "disabled"],
];

const ROWS = [
  ["Primary", "primary", "Book a consulting call"],
  ["Secondary", "secondary", "Read the full case study"],
  ["Link", "link", "Check the scientific publications"],
  ["Submit", "submit", "Submit"],
];

const matrix = (mode) => {
  const rows = ROWS.filter(([, kind]) => !(mode === "dark" && kind === "submit"));
  const head = COLUMNS.map(([title]) => `<th scope="col">${mode === "dark" && title.includes("Loading") ? "Active" : title}</th>`).join("");
  const body = rows
    .map(([title, kind, label]) => {
      const cells = COLUMNS.map(([, state]) => {
        if (kind === "link" && state === "disabled") return `<td aria-label="Not used">—</td>`;
        const forced = kind === "submit" && state === "active" ? "loading" : state;
        const href = kind === "link" ? "#" : "";
        return `<td>${button({ kind, label, mode, state: forced, href })}</td>`;
      }).join("");
      return `<tr><th scope="row">${title}</th>${cells}</tr>`;
    })
    .join("");
  return ground(`<div class="sb-scroll"><table class="sb-matrix"><thead><tr><td></td>${head}</tr></thead><tbody>${body}</tbody></table></div>`, mode);
};

export const StatesMatrix = {
  name: "States matrix",
  render: () => matrix("light") + matrix("dark"),
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    docs: {
      description: {
        story:
          "Every type in every state on light and dark grounds, as in Figma 905:4869. States are forced with classes " +
          "(`is-hover`, `is-focus`, `is-active`, `is-loading`, `is-disabled`). Submit shows loading in the Active column. " +
          "Links are never disabled. Use the pseudo states toolbar to force the real CSS pseudo-classes.",
      },
    },
  },
};
