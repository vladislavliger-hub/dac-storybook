import { radio } from "./radio.js";

export default {
  title: "Atoms/Form controls/Radio",
  tags: ["autodocs"],
  render: (args) => radio(args),
  args: {
    id: "newsletter-yes",
    name: "newsletter",
    value: "yes",
    label: "Yes",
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
          "Radio button with its label, from the consent question of the Figma contact form (918:5463). " +
          "Group radios with **Molecules / Form field** (`control: \"radio-group\"`), which adds the fieldset and legend.",
      },
    },
  },
};

export const Default = {};

export const Checked = { args: { checked: true } };

export const Focus = { args: { state: "focus" } };

export const Disabled = { args: { state: "disabled" } };

export const Pair = {
  render: () =>
    `<div class="sb-row">${radio({ id: "pair-yes", label: "Yes", value: "yes" })}${radio({
      id: "pair-no",
      label: "No",
      value: "no",
    })}</div>`,
};
