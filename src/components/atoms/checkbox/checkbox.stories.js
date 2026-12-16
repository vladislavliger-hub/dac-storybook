import { checkbox } from "./checkbox.js";

export default {
  title: "Atoms/Form controls/Checkbox",
  tags: ["autodocs"],
  render: (args) => checkbox(args),
  args: {
    id: "consent",
    label: "I agree to the processing of my personal data",
    checked: false,
    required: false,
    invalid: false,
    disabled: false,
    state: "default",
  },
  argTypes: {
    state: { control: "select", options: ["default", "focus", "error", "disabled"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Checkbox with its label. 18 px box, 4 px radius, ink when checked, Cool Blue focus ring on keyboard focus. " +
          "The outline uses #7A7A7A (3:1 against white) so the control is visible.",
      },
    },
  },
};

export const Default = {};

export const Checked = { args: { checked: true } };

export const Required = { args: { required: true } };

export const Focus = { args: { state: "focus" } };

export const Invalid = { name: "Error", args: { state: "error", required: true } };

export const Disabled = { args: { state: "disabled", checked: true } };
