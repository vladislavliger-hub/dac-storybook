import { defineMain } from "@storybook/html-vite/node";

export default defineMain({
  framework: {
    name: "@storybook/html-vite",
    options: {},
  },
  stories: ["../src/**/*.mdx", "../src/**/*.stories.js"],
  staticDirs: ["../public"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "storybook-addon-pseudo-states"],
  docs: {
    defaultName: "Docs",
  },
  // Sidebar order (Storybook 11 reads the sort from main.js).
  storySorts: [
    {
      order: [
        "Introduction",
        "Docs",
        ["Decisions", "Foundations", "Buttons", "Motion", "Usage rules", "Figma map", "Astro handoff"],
        "Foundations",
        ["Colors", "Typography", "Spacing and radius", "Grid", "Gradient", "Icons", "Motion"],
        "Atoms",
        ["Button", "Eyebrow", "Logo", "Tag", "Divider", "Form controls", ["Input", "Textarea", "Select", "Checkbox", "Radio"], "*"],
        "Molecules",
        ["Section heading", "Stat", "Breadcrumb", "Form field", "*"],
        "Organisms",
        ["Hero", "Intro", "Trusted by", "Devices", "Benefits", "Capabilities", "Case study", "Applications", "Team", "Certificates", "Process", "Workshop CTA", "Awards", "Webinar", "Expert", "Tech stack", "Contact", "Footer", "Header (WIP)", "AI image label (WIP)", "*"],
        "Templates",
        "Pages",
        "*",
      ],
    },
  ],
  core: {
    disableTelemetry: true,
  },
  // The Lucide icon data (all icons, for the gallery and the icon() helper) is one large chunk by design.
  viteFinal: async (config) => ({
    ...config,
    build: { ...config.build, chunkSizeWarningLimit: 1500 },
  }),
});
