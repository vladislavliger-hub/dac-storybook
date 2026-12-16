import { siteFooter, initSiteFooter, FOOTER_GROUPS, FOOTER_SOCIALS } from "./site-footer.js";
import { tablet, mobile } from "../../../docs/story-helpers.js";

// Wire the mobile accordion after the story is in the page (idempotent).
const withAccordion = (story) => {
  const html = story();
  setTimeout(() => initSiteFooter(document), 0);
  return html;
};

export default {
  title: "Organisms/Footer",
  tags: ["autodocs"],
  render: (args) => siteFooter(args),
  decorators: [withAccordion],
  args: {
    groups: FOOTER_GROUPS,
    open: [0],
    socials: FOOTER_SOCIALS,
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Shareholders information", href: "#" },
      { label: "Contact", href: "#" },
    ],
    address: ["Al. Grunwaldzka 472", "80-309 Gdańsk", "Poland"],
    companyData: [
      { label: "Tax No.", value: "5842864488" },
      { label: "Court Registry No.", value: "0001154273" },
      { label: "Registry No.", value: "540914934" },
    ],
  },
  argTypes: {
    groups: { control: "object", description: "4 link columns `{ title, links: [{ label, href }] }`" },
    open: { control: "object", description: "Mobile accordion: indexes of the groups open at the start" },
    socials: { control: "object", description: "`{ network, href, icon }`; icon is a path under public/img" },
    links: { control: "object", description: "Legal links `{ label, href }`" },
    address: { control: "object", description: "Address lines" },
    companyData: { control: "object", description: "`{ label, value }` pairs" },
    className: { table: { disable: true } },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The site footer at the end of every page: navigation to the main areas, social profiles, legal links, address and company registration data. " +
          "Dark ground with a 2 px gradient line on top, logo first. " +
          "Desktop: 4 link columns of 3 grid columns, then a bottom row of 4 blocks (follow us, links, contact, company data) under a full-width divider. " +
          "Tablet: 2 link columns, bottom row 2 × 2. Mobile: the link columns become an accordion (`<button aria-expanded>`, the first group open), " +
          "then follow us, links and contact side by side, company data in 2 columns. " +
          "The accordion is wired by `initSiteFooter(root)` from `site-footer.js`; without JavaScript every group stays open. " +
          "Links are faint and turn white with an underline on hover; every link is at least 44 px high. " +
          "Social icons are the small raster logos from Figma (no SVG source, brand icons are not in Lucide). " +
          "Content limits: 4 groups, up to 8 links each, link labels up to 2 lines. " +
          "Figma 918:5485 (desktop), 918:5903 (mobile). Catalogue module: `site-footer`.",
      },
    },
  },
};

export const Default = {};

export const Tablet = {
  globals: tablet,
};

export const Mobile = {
  globals: mobile,
};

export const AllGroupsOpen = {
  name: "Mobile · all groups open",
  args: { open: [0, 1, 2, 3] },
  globals: mobile,
};
