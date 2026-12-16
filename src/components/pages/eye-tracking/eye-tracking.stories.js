import { eyeTrackingPage, EYE_TRACKING_SECTIONS } from "./eye-tracking.js";
import { mountPage } from "../../templates/service-page/service-page.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

export default {
  title: "Pages/Eye Tracking",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The approved proof-of-concept page: **Custom AI Eye Tracking Software Development**, built only from the components in this library. " +
          "Section order: Hero, " +
          EYE_TRACKING_SECTIONS.map(([name]) => name).join(", ") +
          ", Footer. The header is a work-in-progress placeholder.",
      },
    },
  },
  render: () => mountPage(eyeTrackingPage()),
};

export const Desktop = {};
export const Tablet = { globals: tablet };
export const Mobile = { globals: mobile };
