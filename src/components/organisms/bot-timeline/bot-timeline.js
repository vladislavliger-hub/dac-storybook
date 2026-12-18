import "../../atoms/button/button.css"; // the Replay button uses the secondary button styles
import "./bot-timeline.css";
import { scroll, inView, animate } from "motion";
import { icon } from "../../../utils/icon.js";
import { cx, highlight as highlightPhrase, nbsp } from "../../../utils/html.js";

/**
 * The five steps of the Build-Operate-Transfer page, verbatim from Figma (1125:2663, 1125:3045).
 * `ours` and `yours` are the people tokens shown for the step in the two payroll lanes:
 * "slot" (a role still to hire, dashed outline), "dac" (on the DAC payroll, gradient) and
 * "you" (on the client's payroll, ink outline). `zone: "yours"` puts the step in the Your payroll
 * lane of the desktop rail (the divider runs above it).
 */
export const BOT_TIMELINE_STEPS = [
  {
    eyebrow: "Before BOT",
    title: "1. Scope",
    tag: "2-4 weeks",
    text: "You share your goals and code under NDA. We review the code, size the team and compare cities with you. You can visit our Gdańsk office before you get the offer.",
    ours: { people: ["slot", "slot", "slot"], label: "Roles to hire" },
  },
  {
    eyebrow: "BOT phase",
    title: "2. Build",
    tag: "6-10 weeks per hiring wave",
    text: "We source candidates, and senior engineers run a hands-on technical check. You interview the shortlist and decide on every hire. By default, each engineer signs a Polish employment contract with DAC.digital.",
    ours: { people: ["dac", "slot", "slot"], label: "First hires" },
  },
  {
    eyebrow: "BOT phase",
    title: "3. Operate",
    tag: "Typically 6-18 months per person",
    text: "The team works on your backlog, and we run employment, payroll and HR. A named Delivery Manager owns ramp-up, quality and retention. You get a monthly open-book report.",
    ours: { people: ["dac", "dac", "dac"], label: "On DAC payroll" },
  },
  {
    eyebrow: "BOT phase",
    title: "4. Transfer",
    tag: "30 days’ notice per person",
    text: "You give written notice and choose who transfers. Each person moves to your Polish entity with their consent. Salary, seniority and benefits carry over, with accounts, repositories and equipment.",
    ours: { people: ["dac"], label: "Stays with DAC (optional)" },
    yours: { people: ["you", "you"], label: "" },
  },
  {
    eyebrow: "After transfer",
    title: "5. Own",
    tag: "",
    text: "Your Polish entity now employs each person who transferred. A post-transfer guarantee applies: if a transferred person resigns in the agreed period, we replace them.",
    ours: { people: ["dac"], label: "Stays with DAC (optional)" },
    yours: { people: ["you", "you"], label: "On your payroll" },
    zone: "yours",
  },
];

const PERSON_KINDS = ["slot", "dac", "you"];
const STEP_STATES = ["done", "active", "next"];
const B = "dac-bot-timeline";

let uid = 0;

const stateOf = (step, active) => (step < active ? "done" : step === active ? "active" : "next");
const round = (n) => Math.round(n * 10) / 10;

/** One people token: dashed slot, gradient (DAC payroll) or ink outline (your payroll). */
const token = (kind, iconSize) => {
  const safe = PERSON_KINDS.includes(kind) ? kind : "slot";
  return `<span class="${B}__token ${B}__token--${safe}">${safe === "slot" ? "" : icon("user", { size: iconSize })}</span>`;
};

/** A group of tokens for one step and one lane, with an optional label (desktop rail only). */
const peopleGroup = ({ view, lane, step, active, group, muted = false, withLabel }) =>
  `<div class="${cx(`${B}__people`, step === active && "is-current", muted && `${B}__people--muted`)}" ` +
  `data-view="${view}" data-lane="${lane}" data-step="${step}">` +
  `<span class="${B}__tokens">${group.people.map((kind) => token(kind, view === "rail" ? 20 : 16)).join("")}</span>` +
  (withLabel && group.label ? `<span class="${B}__people-label">${group.label}</span>` : "") +
  `</div>`;

/**
 * BOT timeline (scroll states): the five steps of Build-Operate-Transfer with a payroll rail that
 * shows people moving from the DAC payroll to the client's (Figma desktop 1125:2663, mobile 1125:3045,
 * scroll states 1125:2738).
 * Desktop: title and lead in columns 1 to 8 with the Replay button on the right; the rail in columns
 * 1 to 3 (progress line, one dot per step, "Our payroll" and "Your payroll" lanes with people tokens),
 * the steps in columns 4 to 12 (head in 3 columns, text from column 7). When the block fits the
 * viewport it is pinned (sticky) and scrolling advances the active step, about 60vh per step.
 * Tablet and mobile: a sticky bar with the two payroll lanes and a 5-segment progress line, the steps
 * as cards below; the card crossing the middle of the screen is the active step.
 * Step states: done (sunken), active (ink, 4 px gradient bar on the left), next (white, Ink Soft text).
 * Without JavaScript, with prefers-reduced-motion: reduce, or with animated false, the block is static
 * at activeStep (default: the final state) and the Replay button is hidden.
 * Call initBotTimeline() after the markup is in the page to start the animation.
 *
 * @param {object} props
 * @param {string} [props.title="See your team move from our payroll to yours"] H2, max 2 lines, no period
 * @param {string} [props.highlight="yours"] one phrase of the title in the gradient
 * @param {string} [props.lead] P big under the title; empty hides it
 * @param {Array<{eyebrow: string, title: string, tag?: string, text: string,
 *   ours?: {people: Array<"slot"|"dac"|"you">, label?: string},
 *   yours?: {people: Array<"slot"|"dac"|"you">, label?: string}, zone?: "ours"|"yours"}>} [props.steps]
 *   3 to 6 steps; title is an H3 ("1. Scope"), tag a short duration, text about 220 characters
 * @param {{ours: string, yours: string}} [props.lanes] lane labels ("Our payroll", "Your payroll")
 * @param {number} [props.activeStep] 1-based step shown in the markup; defaults to the last step (final state)
 * @param {boolean} [props.animated=true] scroll animation and Replay button (needs initBotTimeline()); false renders a static state
 * @param {string} [props.replayLabel="Replay"]
 * @param {string} [props.className=""]
 */
export const botTimeline = ({
  title = "See your team move from our payroll to yours",
  highlight = "yours",
  lead = "Build, Operate and Transfer are the three phases of BOT. Scope comes before them, and ownership follows. Each step moves more control to you.",
  steps = BOT_TIMELINE_STEPS,
  lanes = { ours: "Our payroll", yours: "Your payroll" },
  activeStep,
  animated = true,
  replayLabel = "Replay",
  className = "",
} = {}) => {
  const id = `${B}-title-${++uid}`;
  const count = steps.length;
  const active = Math.min(Math.max(Math.round(Number(activeStep) || count), 1), count);

  // Desktop rail: the Your payroll lane starts at the first step in zone "yours".
  const firstYours = steps.findIndex((step) => step.zone === "yours") + 1 || count + 1;
  const lastOurs = Math.max(firstYours - 1, 1);
  const oursRow = (n) => (n < firstYours ? n : lastOurs);

  const railCell = (n) => {
    const top = round(((n - 1) / (count - 0.5)) * 100);
    const bottom = round(Math.min(n / (count - 0.5), 1) * 100);
    const oursHere = steps
      .map((step, index) => ({ step, n: index + 1 }))
      .filter(({ step, n: s }) => step.ours && oursRow(s) === n);
    const yoursHere = n === firstYours ? steps.map((step, index) => ({ step, n: index + 1 })).filter(({ step }) => step.yours) : [];
    return (
      `<div class="${cx(`${B}__rail`, n === firstYours && `${B}__rail--yours`)}" aria-hidden="true">` +
      `<span class="${B}__line" style="--_from: ${top}%; --_to: ${bottom}%"></span>` +
      `<span class="${B}__dot"></span>` +
      (n === 1 ? `<span class="${B}__lane-label ${B}__lane-label--ours">${lanes.ours}</span>` : "") +
      (n === firstYours ? `<span class="${B}__lane-label ${B}__lane-label--yours">${lanes.yours}</span>` : "") +
      oursHere
        .map(({ step, n: s }) =>
          peopleGroup({ view: "rail", lane: "ours", step: s, active, group: step.ours, muted: s >= firstYours, withLabel: true }),
        )
        .join("") +
      yoursHere
        .map(({ step, n: s }) => peopleGroup({ view: "rail", lane: "yours", step: s, active, group: step.yours, withLabel: true }))
        .join("") +
      `</div>`
    );
  };

  const barZone = (lane) =>
    `<div class="${B}__zone ${B}__zone--${lane}">` +
    `<span class="${B}__lane-label">${lanes[lane]}</span>` +
    `<div class="${B}__zone-people">` +
    steps
      .map((step, index) =>
        step[lane] ? peopleGroup({ view: "bar", lane, step: index + 1, active, group: step[lane], withLabel: false }) : "",
      )
      .join("") +
    `</div></div>`;

  const items = steps
    .map((step, index) => {
      const n = index + 1;
      const state = stateOf(n, active);
      return (
        `<li class="${B}__step is-${state}" data-step="${n}"${state === "active" ? ' aria-current="step"' : ""}>` +
        railCell(n) +
        `<div class="${B}__card">` +
        `<div class="${B}__head">` +
        (step.eyebrow ? `<p class="${B}__eyebrow dac-label">${step.eyebrow}</p>` : "") +
        `<h3 class="${B}__title dac-h4">${nbsp(step.title)}</h3>` +
        (step.tag ? `<p class="${B}__tag">${step.tag}</p>` : "") +
        `</div>` +
        `<p class="${B}__text">${step.text}</p>` +
        `</div></li>`
      );
    })
    .join("");

  return (
    `<section class="${cx("dac-section", B, animated && `${B}--animated`, className)}" aria-labelledby="${id}" ` +
    `data-active="${active}" style="--_steps: ${count}"${animated ? " data-bot-timeline" : ""}>` +
    `<div class="${B}__track">` +
    `<div class="${B}__pin">` +
    `<div class="dac-container"><div class="dac-grid">` +
    `<header class="${B}__heading">` +
    `<h2 class="${B}__heading-title dac-h2" id="${id}">${nbsp(highlightPhrase(title, highlight))}</h2>` +
    (lead ? `<p class="${B}__lead">${lead}</p>` : "") +
    `</header>` +
    (animated
      ? `<div class="${B}__actions" hidden>` +
        `<button class="dac-button dac-button--secondary ${B}__replay" type="button">` +
        `<span class="dac-button__icon" aria-hidden="true">${icon("rotate-ccw", { size: 16 })}</span>` +
        `<span class="dac-button__label">${replayLabel}</span>` +
        `</button></div>`
      : "") +
    `<div class="${B}__lanes" aria-hidden="true">` +
    `<div class="${B}__bar">${barZone("ours")}${barZone("yours")}</div>` +
    `<div class="${B}__segments">` +
    steps.map((_, index) => `<span class="${B}__segment is-${stateOf(index + 1, active)}"></span>`).join("") +
    `</div></div>` +
    `<ol class="${B}__steps">${items}</ol>` +
    `</div></div>` +
    `</div>` +
    `<div class="${B}__spacer" aria-hidden="true"></div>` +
    `</div>` +
    `</section>`
  );
};

/* ---------------------------------------------------------------------------------------------
   Behaviour. Progressive enhancement: the markup is complete and readable without it.
   --------------------------------------------------------------------------------------------- */

const STEP_MS = 900; // Replay: time per step
const MOVE = { duration: 0.4, ease: [0, 0, 0.2, 1] }; // tokens move 400 ms ease-out (Figma annotation)

/** Ancestors that break position: sticky (overflow other than visible or clip, or a transform). */
const stickyBlocked = (el) => {
  for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
    const styles = getComputedStyle(node);
    if (!["visible", "clip"].includes(styles.overflowX) || !["visible", "clip"].includes(styles.overflowY)) return true;
    if (styles.transform !== "none") return true;
  }
  return false;
};

/** Visible people groups per view and lane, with their position, for the token move (FLIP). */
const snapshot = (section) => {
  const rects = new Map();
  section.querySelectorAll(`.${B}__people.is-current`).forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width || rect.height) rects.set(`${el.dataset.view}:${el.dataset.lane}`, rect);
  });
  return rects;
};

/**
 * Show step n (1-based) in a rendered BOT timeline: step, dot, segment and token classes, aria-current.
 * The people tokens move from where they were (400 ms) unless move is false.
 * initBotTimeline() calls it on scroll; a page can also call it directly.
 * @param {HTMLElement} section the .dac-bot-timeline section
 * @param {number} n
 * @param {{move?: boolean}} [options]
 */
export function setBotTimelineStep(section, n, options) {
  setStep(section, n, options);
}

function setStep(section, n, { move = true } = {}) {
  const steps = [...section.querySelectorAll(`.${B}__step`)];
  const count = steps.length;
  const active = Math.min(Math.max(n, 1), count);
  if (Number(section.dataset.active) === active) return;
  const before = move ? snapshot(section) : null;

  section.dataset.active = String(active);
  steps.forEach((li, index) => {
    const state = stateOf(index + 1, active);
    STEP_STATES.forEach((name) => li.classList.toggle(`is-${name}`, name === state));
    if (state === "active") li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });
  section.querySelectorAll(`.${B}__segment`).forEach((segment, index) => {
    const state = stateOf(index + 1, active);
    STEP_STATES.forEach((name) => segment.classList.toggle(`is-${name}`, name === state));
  });
  section.querySelectorAll(`.${B}__people`).forEach((el) => {
    el.classList.toggle("is-current", Number(el.dataset.step) === active);
  });

  if (!before) return;
  section.querySelectorAll(`.${B}__people.is-current`).forEach((el) => {
    const { view, lane } = el.dataset;
    // People that appear in the Your payroll lane come from where the Our payroll tokens were.
    const from = before.get(`${view}:${lane}`) || before.get(`${view}:ours`);
    if (!from) return;
    const to = el.getBoundingClientRect();
    const dx = Math.round(from.left - to.left);
    const dy = Math.round(from.top - to.top);
    if (!dx && !dy) return;
    animate(el, { transform: [`translate(${dx}px, ${dy}px)`, "translate(0px, 0px)"] }, MOVE);
  });
}

/**
 * Start the BOT timeline animation for every [data-bot-timeline] section inside root.
 * Desktop, when the block fits the viewport: the block is pinned and the scroll position picks the
 * step (Scope at the start, Own at the end). Otherwise the step whose card crosses the middle of the
 * screen is active. Replay plays the five steps from the start, one every 900 ms.
 * Does nothing with prefers-reduced-motion: reduce (the block stays in its final, static state).
 * Safe to call more than once: sections already started are skipped.
 * @param {ParentNode} [root=document]
 */
export function initBotTimeline(root = document) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.querySelectorAll("[data-bot-timeline]:not([data-enhanced])").forEach((section) => {
    section.setAttribute("data-enhanced", "");
    section.classList.add("is-enhanced");

    const track = section.querySelector(`.${B}__track`);
    const pin = section.querySelector(`.${B}__pin`);
    const cards = [...section.querySelectorAll(`.${B}__step`)];
    const replayButton = section.querySelector(`.${B}__replay`);
    const count = cards.length;

    let stopScroll = null;
    let stopViews = [];
    let replayTimer = 0;
    let replaying = false;
    let mode = "";

    const go = (n) => {
      if (!replaying) setStep(section, n);
    };

    const unsubscribe = () => {
      stopScroll?.();
      stopScroll = null;
      stopViews.forEach((stop) => stop());
      stopViews = [];
    };

    const teardown = () => {
      unsubscribe();
      clearTimeout(replayTimer);
      window.removeEventListener("resize", onResize);
    };

    // Pinned (desktop): progress through the scroll distance of the spacer picks the step.
    const startPinned = () => {
      const pinTop = Math.max(0, Math.round((window.innerHeight - pin.offsetHeight) / 2));
      section.style.setProperty("--_pin-top", `${pinTop}px`);
      stopScroll = scroll(() => {
        if (!section.isConnected) return teardown();
        const range = track.offsetHeight - pin.offsetHeight;
        const progress = range > 0 ? (pinTop - track.getBoundingClientRect().top) / range : 1;
        go(1 + Math.round(Math.min(Math.max(progress, 0), 1) * (count - 1)));
      });
    };

    // Flow (tablet, mobile, short desktop windows): the card crossing the middle of the screen is active.
    const startFlow = () => {
      stopViews = cards.map((card, index) =>
        inView(
          card,
          () => {
            if (!section.isConnected) return teardown();
            go(index + 1);
          },
          { margin: "-50% 0px -50% 0px" },
        ),
      );
    };

    const layout = () => {
      if (!section.isConnected) return teardown();
      const pinned =
        window.innerWidth >= 1280 && pin.offsetHeight <= window.innerHeight && !stickyBlocked(section);
      section.classList.toggle("is-pinned", pinned);
      const next = pinned ? "pinned" : "flow";
      if (next === mode) return;
      mode = next;
      unsubscribe();
      if (pinned) startPinned();
      else startFlow();
    };

    let resizeQueued = false;
    function onResize() {
      if (resizeQueued) return;
      resizeQueued = true;
      requestAnimationFrame(() => {
        resizeQueued = false;
        mode = "";
        layout();
      });
    }

    const replay = () => {
      clearTimeout(replayTimer);
      replaying = true;
      setStep(section, 1);
      let current = 1;
      const tick = () => {
        current += 1;
        setStep(section, current);
        replayTimer = setTimeout(current < count ? tick : () => (replaying = false), STEP_MS);
      };
      replayTimer = setTimeout(tick, STEP_MS);
    };

    if (replayButton) {
      replayButton.closest(`.${B}__actions`).hidden = false;
      replayButton.addEventListener("click", replay);
    }

    setStep(section, 1, { move: false });
    layout();
    window.addEventListener("resize", onResize);
  });
}
