import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

const theme = create({
  base: "light",
  brandTitle: "DAC.digital components",
  brandUrl: "./",
  brandImage: "img/brand/logo-dac-black.svg",
  brandTarget: "_self",

  colorPrimary: "#FF5308",
  colorSecondary: "#1982FF",

  appBg: "#F6F6F7",
  appContentBg: "#FFFFFF",
  appPreviewBg: "#FFFFFF",
  appBorderColor: "#E4E4E4",
  appBorderRadius: 4,

  fontBase: '"Nunito Sans", "Segoe UI", system-ui, -apple-system, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',

  textColor: "#2D2D2D",
  textInverseColor: "#FFFFFF",
  textMutedColor: "#4A4A4A",

  barTextColor: "#4A4A4A",
  barSelectedColor: "#1982FF",
  barHoverColor: "#1982FF",
  barBg: "#FFFFFF",

  inputBg: "#FFFFFF",
  inputBorder: "#E4E4E4",
  inputTextColor: "#2D2D2D",
  inputBorderRadius: 8,
});

addons.setConfig({
  theme,
  sidebar: { showRoots: true },
});
