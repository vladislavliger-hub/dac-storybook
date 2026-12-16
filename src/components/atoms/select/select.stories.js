import { select } from "./select.js";
import { FIELD_STATES } from "../input/input.js";

export default {
  title: "Atoms/Form controls/Select",
  tags: ["autodocs"],
  render: (args) => `<div style="max-width: 368px">${select(args)}</div>`,
  args: { id: "industry", value: "", placeholder: "Select an option", required: false, invalid: false, disabled: false, state: "default" },
  argTypes: {
    state: { control: "select", options: FIELD_STATES },
    options: { control: "object" },
  },
  parameters: {
    a11y: { config: { rules: [{ id: "label", enabled: false }, { id: "select-name", enabled: false }] } },
    docs: {
      description: {
        component:
          "Native `<select>` with the input look and a Lucide `chevron-down` (16 px). Native, so it works with the keyboard and on touch devices. " +
          "On a page use **Molecules / Form field** for the label and messages.",
      },
    },
  },
};

export const Default = {};

export const Selected = { args: { value: "Healthcare" } };

export const Focus = { args: { state: "focus" } };

export const Disabled = { args: { state: "disabled" } };
