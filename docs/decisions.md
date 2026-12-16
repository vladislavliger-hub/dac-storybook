# Decisions so far

Anonymized summary of the design reviews and the marketing and development meetings held in December 2026. Roles, not names.

## Direction

- The new site is an **evolution, not a revolution**. Content is migrated 1:1 first (SEO), texts are not rewritten during the migration. Menu, home page and offer pages come later.
- One page was redesigned first as a proof of concept: the **Eye Tracking service page**. Its sections are the reference for every other page.
- The real value is a **set of blocks that look right in any order**, not single page layouts. Rules for spacing, hierarchy and color are built into the blocks so that marketing can assemble pages (with Claude) without a designer.
- The direction was accepted by marketing and development on 16 December 2026.

## Brand

- The **style guide is applied 1:1**: the Infomotion palette and Nunito Sans. No muted or darkened brand colors, no extra tints (no purple or blue washes that are not in the guide).
- The **gradient is an accent**, not a background for text. See `foundations.md`.
- **Sharp corners** on cards, panels, sections and images. Only buttons (pill) and form fields (8 px) are rounded.
- **No shadows** on flat surfaces (cards, panels, sections). Shadows only on elevated layers (dialogs, toasts, tooltips) and as the button glow.
- Text must meet **WCAG AA**. Small white text on the gradient is not allowed (3.23:1).

## Layout

- Every block sits on a **visible 12-column grid** (desktop), 8 columns on tablet, 4 on mobile. Divisions in neighbouring sections must line up.
- Reading order: heading on the left, content on the right. Long lines are avoided (max about 75 characters).
- Photo proportions follow the content (covers 1200 × 680), never the default 4:3 WordPress crops.

## Components

- About 30 base blocks, each with variants (with and without image) and color modes (light, dark).
- The hero has **optional modules**: description and a stats row with icons, switchable on and off.
- **Buttons** were rebuilt as one system with all states (see `buttons.md`). The old gradient-filled button with small white text failed contrast.
- **Design must work without hover.** Hover is an enhancement, never the only way to show information.
- **Icons**: one simple line library for the whole site, **Lucide** (free, ISC license). Old detailed icons may stay where they are as small illustrations; no new ones are drawn in that style.
- Headings never end with a period.
- Images that are generated or edited with AI get an **"AI generated / AI modified" label** (EU rules, mainly case studies). Work in progress: the label is designed as an overlay layer that can be switched on in CSS.

## Not decided yet (work in progress)

- Header and mega menu, mobile menu.
- Blog article, case study, career and contact page layouts.
- Motion details beyond hover and press (menu, accordion, sliders).
- Cookie banner and the in-house contact form connected to HubSpot (the HubSpot calendar stays).

## Process

- Implementation: Astro (moving off WordPress). This repository is the code handoff: components in plain HTML and CSS on shared tokens, documented in Storybook.
- Accessibility checklist: alt texts, keyboard navigation, focus states, contrast. Marketing provides an SEO checklist for the migration.
