import "./faq.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon } from "../../../utils/icon.js";
import { cx } from "../../../utils/html.js";

// Questions and answers of the three service pages, verbatim. The open answer comes from Figma
// (typos fixed there: "Tensorflow" -> "TensorFlow", "buid" -> "build"); the answers that Figma
// hides (closed items) come from the live pages.

/** TensorFlow Development Services (Figma 992:5213 desktop, 994:5364 mobile). */
export const FAQ_TF = [
  {
    question: "What is TensorFlow?",
    answer: "TensorFlow is an open-source machine learning framework developed by the Google Brain Team for research projects. It’s an alternative to PyTorch that also supports defining neural network models, but it uses a static computational graph instead of a dynamic one.",
  },
  {
    question: "Is TensorFlow relevant in 2025?",
    answer: "Yes, TensorFlow remains highly relevant in 2025. While the ML ecosystem continues to evolve, TensorFlow is still widely used across many domains and industries for computer vision, natural language processing, time-series forecasting, and even statistical modeling.",
  },
  {
    question: "When should I use TensorFlow?",
    answer: "You should use TensorFlow when you're building machine learning models for NLP, computer vision, etc. TensorFlow is known for its wide deployment support that can range from high performing cloud machines to minuscule edge devices and even web browsers.",
  },
  {
    question: "Is PyTorch or TensorFlow better?",
    answer: "Both frameworks are powerful. Many teams even use both, choosing based on the project phase or application. If you're developing a computer vision solution that needs to move from prototype to production smoothly, TensorFlow can be a strong fit, so can be PyTorch.",
  },
];

/** Proof of Concept (PoC) Development in Computer Vision (Figma 997:5436 desktop, 998:5601 mobile). */
export const FAQ_POC = [
  {
    question: "What is Proof of Concept?",
    answer: "A Proof of Concept (PoC) for Computer Vision is a small, pilot project designed to demonstrate whether a particular computer vision solution is technically viable and effective for your application before proceeding with full-scale implementation. The concept comes from software development, where engineers build a small concept of a solution to prove its value.",
  },
  {
    question: "What can I expect from Computer Vision Proof of Concept?",
    answer: "assesses whether computer vision can effectively solve your particular application (detecting defects, verifying dimensions, or counting components) and shows you how accurately, quickly, and robustly the algorithm performs under your conditions, including your products, lighting, camera placement, and production speed. It also helps identify which technologies are most appropriate for your production process.",
  },
  {
    question: "What will I get as a Proof of Concept in Computer Vision?",
    answer: "You'll receive a small-scale, functional system tailored to your application. We will help you set up cameras and light and create algorithm that can detect defects, measure dimensions, or count components in your production process.",
  },
  {
    question: "How long does it take to create a Proof of Concept?",
    answer: "The timeline for developing a PoC varies depending on your application's complexity and requirements. Some PoCs can be up and running in as little as 2 weeks, while others may take up to a month. It's usually best to start after a brief consultation or assessment which helps us understand your process, identify key technical challenges, and gauge the amount of work involved. Once we have that information, we can provide a more accurate timeline for your PoC.",
  },
  {
    question: "What tools are used in creating Proof of Concept?",
    answer: "A Proof of Concept for Computer Vision typically involves a combination of hardware, software, and frameworks. This includes cameras, lighting, sensors, and computing hardware for capturing and processing images; specialized software and libraries, such as OpenCV, TensorFlow, or custom code, for developing and evaluating models; and frameworks or toolkits for rapid prototyping.",
  },
  {
    question: "Who develops CV Proof of Concepts?",
    answer: "You need a team of Computer Vision Engineers, who design, train, and fine-tune the algorithm or pipeline; Project Managers, who oversee the process, align goals with business needs, and keep everything on track; and Software Engineers, who integrate the algorithm into a functional application or production pipeline.",
  },
];

/** Build-Operate-Transfer (Figma 1112:2531 desktop, 1115:2746 mobile). Section title on that page: "Get answers before your first call". */
export const FAQ_BOT = [
  {
    question: "What is Build-Operate-Transfer (BOT)?",
    answer: "BOT is a model in which a partner builds and runs a team, then transfers it to you. At DAC, we hire the people you approve and employ them in Poland. We run the team and transfer it when you are ready. In Build, we find and verify candidates, and you decide on every hire. In Operate, DAC.digital sp. z o.o. in Gdańsk is the legal employer. We run payroll, HR and compliance, and a Delivery Manager runs ramp-up and quality. In Transfer, each person moves to your Polish entity, and our fees stop.",
  },
  {
    question: "Is BOT a form of nearshoring?",
    answer: "BOT is nearshoring to Poland with a transfer: software development in Poland with your own team, which you take over at the end. We cover every step from search to transfer: recruiting, a hands-on technical check, employment and running the team.",
  },
  {
    question: "How is BOT different from outsourcing or staff augmentation?",
    answer: "With BOT, you own the team and the IP at the end, and our fees stop. Outsourcing and staff augmentation rent capacity for as long as you pay. With DAC, you decide on every hire and approve each salary band. Work product is yours from creation. You pay salaries and employer costs at cost, and a monthly open-book report shows them. We agree the exit before anyone starts, so the contract plans for its own end. In staff augmentation, you usually pick from vendor profiles, and the vendor keeps employing the people. Contracts vary by vendor.",
  },
  {
    question: "Do we need a Polish entity to start?",
    answer: "No. DAC employs the team during Build and Operate. Your entity must be live at least 60 days before the first transfer. We connect you with partner law firms. They scope entity setup, legal and tax structuring separately from our offer. We can also run a briefing on Polish labour law, including the 2026 changes, for your HR and legal team. Your team can start in our Gdańsk office or a coworking space. You set up the entity during Operate, so hiring does not wait for it.",
  },
  {
    question: "How fast can we start?",
    answer: "In 2026 engagements, first verified CVs arrived in about two weeks. Signed offers followed in three to five weeks. First starters joined after one to three months, because Polish notice periods apply. The Scope phase comes first: NDA, code review and team design. DAC engineers can start on T&amp;M while hiring runs, so work begins before the hired team arrives. You can speed up each hiring wave on your side. Offer interview slots within five business days and give feedback within three.",
  },
  {
    question: "How does BOT work under Polish labour law?",
    answer: "Work instructions reach the team only through DAC's Delivery Manager. We designed this channel to keep the model outside the Polish Act of 9 July 2003 on temporary work. The service runs as a managed technology service. Our lawyers reviewed the setup after the 2026 labour-law changes. In practice, your product owner sets the backlog and accepts the work. The Delivery Manager passes the work instructions to the engineers. Your counsel can review the frame agreement, the service order and the DPA before you sign.",
  },
  {
    question: "How does the transfer work?",
    answer: "Transfer runs person by person, on your written notice and with each employee's consent. Salary, seniority date, holiday entitlement and benefits carry over. You give at least 30 days' written notice per person, and you choose who transfers. Each person transfers by one of three legal routes. The default is a tripartite agreement: DAC employment ends and yours starts the next day. We hand over accounts, repositories, documents and equipment.",
  },
  {
    question: "What happens if someone does not fit or leaves?",
    answer: "We replace them. During Operate, you can decline anyone at no cost. If someone leaves during Operate, we find a replacement at no extra Build fee. Each replacement candidate goes through the same six-step check, and you decide on the hire. After transfer, a guarantee applies for an agreed period. If a transferred person resigns in that period, we replace them.",
  },
  {
    question: "What if we skip the transfer?",
    answer: "You can. Transfer is optional, person by person. If you do not transfer, we run an orderly exit with up to three months of support. We hand over data, access and IP at no cost. You can also keep people in Operate on a rolling monthly basis. On the fast start with DAC engineers on T&amp;M, the Transfer fee applies only if a transfer happens. The contract has one rule for direct hires. If you hire a team member directly within 12 months, the contract treats it as a transfer.",
  },
];

let uid = 0;

/**
 * One FAQ item (Figma library "FAQ item" 639:2075: Size Desktop/Mobile x State Closed/Open).
 * The question is a button inside an H3 (WAI-ARIA accordion pattern): the whole header row is
 * the click target, aria-expanded tells the state, aria-controls points at the answer region.
 *
 * @param {object} props
 * @param {string} props.question one line on desktop if possible, no HTML
 * @param {string|string[]} props.answer one or more paragraphs; HTML allowed (links, <strong>)
 * @param {boolean} [props.open=false]
 * @param {string} props.id unique id prefix of the item
 */
export const faqItem = ({ question, answer, open = false, id }) => {
  const paragraphs = (Array.isArray(answer) ? answer : [answer]).filter(Boolean);
  return (
    `<div class="dac-faq__item" data-open="${open}">` +
    `<h3 class="dac-faq__heading">` +
    `<button class="dac-faq__toggle" type="button" id="${id}-button" aria-expanded="${open}" aria-controls="${id}-panel">` +
    `<span class="dac-faq__question">${question}</span>` +
    `<span class="dac-faq__icon" aria-hidden="true">` +
    icon("plus", { size: 24, className: "dac-faq__plus" }) +
    icon("minus", { size: 24, className: "dac-faq__minus" }) +
    `</span>` +
    `</button></h3>` +
    `<div class="dac-faq__panel" id="${id}-panel" role="region" aria-labelledby="${id}-button">` +
    `<div class="dac-faq__clip"><div class="dac-faq__answer">` +
    paragraphs.map((text) => `<p>${text}</p>`).join("") +
    `</div></div></div>` +
    `</div>`
  );
};

/**
 * FAQ (accordion): split H2 in columns 1 to 4 and the questions in columns 5 to 12 on desktop;
 * heading above the questions on tablet and mobile. White items on the sunken ground; the open
 * item has the 2 px gradient strip on top, a minus icon and the answer in P Base.
 * Figma: TensorFlow 992:5213 / 994:5364, PoC 997:5436 / 998:5601, BOT 1112:2531 / 1115:2746,
 * library item 639:2075.
 *
 * Behaviour: one item open at a time; a click on the open item closes it. Wire it with
 * initFaq(root) after the markup is in the page. Without JavaScript every answer stays visible
 * (closed answers are hidden only once the accordion is wired). Open and close animate the
 * panel height and fade the answer with the motion tokens; with reduced motion they switch at once.
 *
 * @param {object} props
 * @param {string} [props.title="Frequently Asked Questions"] H2, max 2 lines in the split column, no period
 * @param {string} [props.highlight=""] optional gradient phrase of the title (1 to 3 words)
 * @param {Array<{question: string, answer: string|string[]}>} [props.items=FAQ_TF] 3 to 10 items
 * @param {number|null} [props.open=0] index of the item open at the start; null or -1 closes all
 * @param {"sunken"|"default"} [props.ground="sunken"] items are white on sunken (Figma), #F6F6F7 on white
 * @param {string} [props.idPrefix] prefix of the element ids; unique per page (generated when empty)
 * @param {string} [props.className=""]
 */
export const faq = ({
  title = "Frequently Asked Questions",
  highlight = "",
  items = FAQ_TF,
  open = 0,
  ground = "sunken",
  idPrefix = "",
  className = "",
} = {}) => {
  const prefix = idPrefix || `dac-faq-${++uid}`;
  const titleId = `${prefix}-title`;
  return (
    `<section class="${cx(
      "dac-section",
      "dac-faq",
      ground === "sunken" ? "dac-section--sunken" : "dac-faq--on-default",
      className,
    )}" aria-labelledby="${titleId}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    sectionHeading({ title, highlight, lead: "", layout: "split", id: titleId, className: "dac-faq__intro" }) +
    `<div class="dac-faq__list" data-reveal>` +
    items.map((item, index) => faqItem({ ...item, open: index === open, id: `${prefix}-${index + 1}` })).join("") +
    `</div>` +
    `</div></div></section>`
  );
};

/**
 * Wire every FAQ inside root: click (or Enter / Space on the focused question) opens an item and
 * closes the others. Safe to call more than once; FAQs already wired are skipped.
 * Storybook and plain HTML previews call it after rendering; Astro loads it as a small script.
 * @param {ParentNode} [root=document]
 */
export function initFaq(root = document) {
  if (typeof window === "undefined" || !root?.querySelectorAll) return;
  root.querySelectorAll(".dac-faq:not([data-enhanced])").forEach((section) => {
    section.setAttribute("data-enhanced", "");
    const items = [...section.querySelectorAll(".dac-faq__item")];
    const setOpen = (item, open) => {
      item.setAttribute("data-open", String(open));
      item.querySelector(".dac-faq__toggle")?.setAttribute("aria-expanded", String(open));
    };
    items.forEach((item) => {
      item.querySelector(".dac-faq__toggle")?.addEventListener("click", () => {
        const next = item.getAttribute("data-open") !== "true";
        if (next) items.forEach((other) => other !== item && setOpen(other, false));
        setOpen(item, next);
      });
    });
    // Transitions start after the first frame, so the closed items do not animate at start-up.
    requestAnimationFrame(() => requestAnimationFrame(() => section.setAttribute("data-animate", "")));
  });
}
