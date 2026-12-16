import { textarea } from "./textarea.js";
import { FIELD_STATES } from "../input/input.js";

export default {
  title: "Atoms/Form controls/Textarea",
  tags: ["autodocs"],
  render: (args) => `<div style="max-width: 752px">${textarea(args)}</div>`,
  args: { id: "help", value: "", rows: 4, required: false, invalid: false, disabled: false, state: "default" },
  argTypes: {
    state: { control: "select", options: FIELD_STATES },
    rows: { control: { type: "number", min: 2, max: 12 } },
  },
  parameters: {
    a11y: { config: { rules: [{ id: "label", enabled: false }] } },
    docs: {
      description: {
        component: "Multi-line field with the input look. On a page use **Molecules / Form field** for the label and messages.",
      },
    },
  },
};

export const Default = {};

export const Focus = { args: { state: "focus" } };

export const Invalid = { name: "Error", args: { state: "error" } };

export const Disabled = { args: { state: "disabled" } };
