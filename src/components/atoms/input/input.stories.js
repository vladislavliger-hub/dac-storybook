import { input, FIELD_STATES } from "./input.js";

export default {
  title: "Atoms/Form controls/Input",
  tags: ["autodocs"],
  render: (args) => `<div style="max-width: 368px">${input(args)}</div>`,
  args: {
    id: "first-name",
    type: "text",
    value: "",
    placeholder: "",
    autocomplete: "given-name",
    required: false,
    invalid: false,
    disabled: false,
    state: "default",
  },
  argTypes: {
    type: { control: "select", options: ["text", "email", "tel", "url", "number", "search", "password"] },
    state: { control: "select", options: FIELD_STATES, description: "Forces a state for documentation" },
    describedBy: { control: "text" },
  },
  parameters: {
    a11y: { config: { rules: [{ id: "label", enabled: false }] } },
    docs: {
      description: {
        component:
          "Bare text input. On a page always use **Molecules / Form field**, which adds the visible label, the required mark, the hint and the error message. " +
          "Figma contact form node 918:5463.",
      },
    },
  },
};

export const Default = {};

export const Filled = { args: { value: "Anna" } };

export const Hover = { args: { state: "hover" } };

export const Focus = { args: { state: "focus" } };

export const Invalid = { name: "Error", args: { state: "error", value: "not-an-email", type: "email" } };

export const Disabled = { args: { state: "disabled", value: "Anna" } };
