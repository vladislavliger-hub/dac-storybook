import "./applications.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { button } from "../../atoms/button/button.js";
import { icon as lucide } from "../../../utils/icon.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

/**
 * Default tiles: the Eye Tracking page (Figma 918:5225). The Figma icons are custom line icons;
 * these are the closest Lucide icons: heart-pulse, graduation-cap, shopping-cart, shield-check.
 */
export const APPLICATION_ITEMS = [
  {
    icon: "heart-pulse",
    title: "Healthcare and Diagnostics",
    text: "Track eye position and eye movement for patient monitoring, cognitive assessment, and disease detection.",
  },
  {
    icon: "graduation-cap",
    title: "Training and e-Learning",
    text: "Keep an eye on student and employee engagement and create an immersive experience.",
  },
  {
    icon: "shopping-cart",
    title: "Retail and eCommerce",
    text: "Build a real-time gaze tracking for in-store and online shopper behavior and customer experience.",
  },
  {
    icon: "shield-check",
    title: "Security and safety",
    text: "Design eye tracking and facial recognition systems that detect substance abuse or inspect driver’s focus and gaze behavior.",
  },
];

/* ------------------------------------------------------------------------------------------------
   TensorFlow page (Figma 990:4913 desktop, 993:5123 mobile)
   ------------------------------------------------------------------------------------------------ */

/** TF "What Can We Do For You?" (Figma 990:5035 / 993:5191): stacked, 2 per row, lists. */
export const TF_SERVICES = {
  title: "What Can We Do For You?",
  layout: "stacked",
  iconColor: "blue",
  items: [
    {
      icon: "rocket",
      title: "Hire Us for End-to-End TensorFlow Development",
      text: "Get a team that will create a deep learning model using TensorFlow and make sure that the project is both technically viable and aligned with your business objectives.",
      listTitle: "Apart from running a project from start to finish, we can:",
      list: [
        "Scale a Proof of Concept into functional product",
        "Embed AI into an existing system effortlessly",
        "Turn R&amp;D into a market-ready product",
        "Get leadership and guidance on TensorFlow projects",
      ],
    },
    {
      icon: "cpu",
      title: "Compress TensorFlow Model Size",
      text: "Reduce model size while making it more efficient for smartphones, IoT devices, and embedded systems. Speed up inference for real-time AI and reduce storage and computational costs.",
      listTitle: "Additionally, you can ask us about:",
      list: ["Hyperparameter tuning", "Pruning and quantization techniques"],
    },
    {
      icon: "refresh-cw",
      title: "Model Maintenance and Scale",
      text: "Adopt your existing model to new use cases, improve accuracy, and maintain the best performance, so your solution keeps its state-of-the-art status. We can:",
      list: ["Retrain a TensorFlow model with new datasets or synthetic data", "Get MLOps services for TensorFlow"],
    },
    {
      icon: "eye",
      title: "Transparent and Advanced AI Modeling",
      text: "Improve transparency in AI decision-making. Ensure compliance with GDPR, ISO standards, and industry regulations while making your TensorFlow models explainable and trustworthy. We can also help you train a shared TensorFlow model across multiple edge devices without the need of the data to be sent to a central system. Maintain privacy of end-users and stay compliant with regulations like GDPR.",
    },
  ],
};

/** TF Industries (Figma 991:5010 / 994:5143): split, H3-size heading, last tile spans the row. */
export const TF_INDUSTRIES = {
  title: "DAC.digital Can Drive Innovation with TensorFlow Across Those and Other Industries",
  lead: "",
  titleSize: "h3",
  iconColor: "blue",
  items: [
    {
      icon: "heart-pulse",
      title: "HealthTech and MedTech",
      text: "Build wearable health devices that use real-time data and personalized apps that improve mental and physical health. Develop accurate diagnostic tools, AI medical image analysis, and real-time patient monitoring apps.",
    },
    {
      icon: "sprout",
      title: "Agriculture",
      text: "Leverage precision farming, crop prediction, and more to improve efficiency and sustainability in agriculture.",
    },
    {
      icon: "truck",
      title: "Logistics and Transportation",
      text: "Optimize route planning, demand forecasting, and fleet management to create efficiencies in logistics and transportation.",
    },
    {
      icon: "factory",
      title: "Manufacturing",
      text: "Take advantage of AI and optimize quality control, enable predictive maintenance, and create smarter manufacturing processes.",
      link: { label: "Learn more", href: "#" },
    },
    {
      icon: "building",
      title: "Smart cities",
      text: "Implement TensorFlow in smart city projects for data-driven decision-making, traffic management, and energy optimization.",
    },
  ],
};

/** TF "What Can You Use TensorFlow For?" (Figma 992:5009 / 994:5181): stacked, 3 per row, no icons, white ground. */
export const TF_USE_CASES = {
  title: "What Can You Use TensorFlow For?",
  layout: "stacked",
  columns: 3,
  ground: "light",
  showIcons: false,
  items: [
    {
      title: "Find What You Need Within Image",
      text: "Use TensorFlow for defect detection, medical diagnosis, face recognition, and other computer vision applications with TensorFlow’s ability to tell what’s in the image.",
    },
    {
      title: "Natural Language Processing",
      text: "Use TensorFlow to power NLP models for tasks like text generation, chatbots, and language translation. Build smart search engines and conversational agents.",
    },
    {
      title: "Handwriting Recognition",
      text: "Convert handwritten texts into digital format. Digitize documents, sort them out, and grade them automatically.",
    },
    {
      title: "Predictive Maintenance",
      text: "Use deep learning models to analyze patterns and predict maintenance needs of your equipment. Eliminate unexpected breakdowns in the manufacturing and medical industry.",
      link: { label: "Check Predictive Maintenance Solutions", href: "#" },
    },
    {
      title: "Computational-Based Simulations",
      text: "TensorFlow is used in scientific research, physics simulations, and engineering applications to model complex systems.",
    },
    {
      title: "Reinforcement Learning",
      text: "Allow models to improve as they operate. TensorFlow can help to define Reinforcement Learning scenarios, training environments, and sandbox simulations.",
    },
    {
      title: "TensorFlow Deployment and Interoperability",
      text: "Deploy TensorFlow models across various platforms:",
      list: [
        "Mobile AI – Run models efficiently on iOS and Android, enabling on-device intelligence while preserving user privacy.",
        "Cloud and Web Services – Deploy models as scalable APIs or integrate them into data processing pipelines.",
        "Edge and Embedded Systems – Optimize models for IoT devices, microcontrollers, and custom hardware for real-time inference.",
      ],
    },
  ],
};

/** TF "Why DAC.digital" (Figma 992:5090 / 994:5247). Heading verbatim from the live page. */
export const TF_WHY = {
  title: "Why Develop PyTorch Models with DAC.digital",
  lead: "",
  titleSize: "h3",
  iconColor: "blue",
  items: [
    {
      icon: "target",
      title: "We’re experienced in scoping the project",
      text: "Every TensorFlow project starts with a well-defined scope. Our team assesses requirements, identifies challenges, and focuses on creating a solution that aligns with your business goals.",
    },
    {
      icon: "brain",
      title: "We first consult, then build",
      text: "Before development begins, we take the time to understand your needs and objectives. Our experts provide in-depth consulting, helping you choose the right strategies.",
    },
    {
      icon: "chart-column",
      title: "We’re focused on bringing you the best ROI",
      text: "AI should drive measurable business value. And we’re here to help you achieve high returns on your AI investment with scalable deep learning models and custom software.",
    },
    {
      icon: "graduation-cap",
      title: "We have the right talent on board",
      text: "Whether you need a full application, model optimization, or integration into existing infrastructure, we have the expertise in deep learning, software development, and DevOps.",
    },
  ],
};

/* ------------------------------------------------------------------------------------------------
   PoC Computer Vision page (Figma 995:5226 desktop, 998:5423 mobile)
   ------------------------------------------------------------------------------------------------ */

/** PoC "Why start with PoC" (Figma 995:5300 / 998:5444): icon and text, no tile titles. */
export const POC_WHY = {
  title: "Why Should You Consider Starting Your Computer Vision Project from a Proof of Concept?",
  lead: "",
  titleSize: "h3",
  iconColor: "blue",
  items: [
    {
      icon: "shield-check",
      text: "Mitigate risks by identifying potential issues and limitations early in the development process and reduce the risk of failure.",
    },
    {
      icon: "chart-line",
      text: "Validating your projects early on saves you from making significant investments in a project that can fail.",
    },
    { icon: "flask-conical", text: "Test the idea for technological feasibility." },
    {
      icon: "rocket",
      text: "You can develop innovative ideas and bring them to market faster by validating the project early.",
    },
    { icon: "refresh-cw", text: "If necessary, you can stay agile by quickly pivoting early in the project." },
    {
      icon: "sliders-horizontal",
      text: "You can test the processes and workflows, leading to more efficient implementation.",
    },
  ],
};

/** PoC "What we do" (Figma 995:5381 / 998:5508): photo across the grid, then split heading and text tiles. */
export const POC_WHAT_WE_DO = {
  title: "What Can We Do to Help You With PoC Development in Computer Vision?",
  lead: "",
  titleSize: "h3",
  ground: "light",
  showIcons: false,
  image: {
    src: "applications/smart-livestock-farming.webp",
    alt: "Hands holding a tablet with a smart livestock farming app in a cow barn",
    width: 1536,
    height: 706,
  },
  items: [
    {
      text: "The extensive knowledge of seasoned computer vision engineers and PhD-level scientists will help you assess the technological possibility of your idea.",
    },
    {
      text: "With a flexible and partnership-oriented approach, we’ll discuss your ideas and challenge them, if necessary, to find the most optimal solution.",
    },
    { text: "We will help you quickly pivot if necessary and propose the most optimal alternatives." },
    { text: "You can count on our assistance moving from the PoC to MVP and product implementation." },
    {
      text: "After successfully implementing your product, we’ll help you with maintenance and support and ensure you have the knowledge to continue independently.",
    },
  ],
};

/** PoC "Services offered" (Figma 997:5389 / 998:5561): icon, title and a caption tag. */
export const POC_SERVICES = {
  title: "What Services Do We Offer for Your Smooth Computer Vision Project Development?",
  lead: "",
  titleSize: "h3",
  ground: "light",
  iconColor: "blue",
  items: [
    { icon: "brain", title: "Machine Learning Development", tag: "Machine Learning" },
    { icon: "layout-grid", title: "AI-Enhanced Software Development", tag: "Artificial Intelligence" },
    { icon: "refresh-cw", title: "MLOps", tag: "MLOps Services" },
    { icon: "cpu", title: "Hardware Design and Development", tag: "Embedded Systems" },
  ],
};

/**
 * One tile. Every part is optional except one of title or text. Order: icon, H3 (H5 size),
 * text paragraphs, list title (P bold), bulleted list, caption tag, link. Not interactive itself;
 * only the link is.
 *
 * @param {object} props
 * @param {string} [props.icon=""] Lucide name (Foundations / Icons); empty hides the icon
 * @param {string} [props.title=""] 2 lines max; empty leaves the tile without a heading (PoC "Why")
 * @param {string|string[]} [props.text=""] one or more paragraphs, about 220 characters each
 * @param {string} [props.listTitle=""] P bold line above the list
 * @param {string[]} [props.list=[]] bulleted list, 2 to 4 short items
 * @param {string} [props.tag=""] caption line under the title (PoC services: the service category)
 * @param {{label: string, href: string}|null} [props.link=null] link button (ink label, gradient arrow)
 * @param {boolean} [props.showIcon=true]
 * @param {"gradient"|"blue"} [props.iconColor="gradient"]
 */
export const applicationTile = ({
  icon = "",
  title = "",
  text = "",
  listTitle = "",
  list = [],
  tag = "",
  link = null,
  showIcon = true,
  iconColor = "gradient",
}) => {
  const paragraphs = (Array.isArray(text) ? text : [text]).filter(Boolean);
  return (
    `<li class="dac-applications__tile" data-reveal>` +
    (showIcon && icon
      ? `<span class="${cx("dac-applications__icon", iconColor === "blue" && "dac-applications__icon--blue")}">${lucide(icon, { size: 32, gradient: iconColor !== "blue" })}</span>`
      : "") +
    (title ? `<h3 class="dac-applications__title">${nbsp(title)}</h3>` : "") +
    paragraphs.map((p) => `<p class="dac-applications__text">${p}</p>`).join("") +
    (listTitle ? `<p class="dac-applications__list-title">${listTitle}</p>` : "") +
    (list.length ? `<ul class="dac-applications__list">${list.map((li) => `<li>${li}</li>`).join("")}</ul>` : "") +
    (tag ? `<p class="dac-applications__tag">${tag}</p>` : "") +
    (link && link.label
      ? `<div class="dac-applications__link">${button({ label: link.label, href: link.href || "#", kind: "link" })}</div>`
      : "") +
    `</li>`
  );
};

/**
 * Applications / feature tiles. Figma: Eye Tracking 918:5225 / 918:5660 (default), TensorFlow
 * Services 990:5035 / 993:5191, Industries 991:5010 / 994:5143, Use cases 992:5009 / 994:5181,
 * Why DAC.digital 992:5090 / 994:5247, PoC Why 995:5300 / 998:5444, What we do 995:5381 / 998:5508,
 * Services offered 997:5389 / 998:5561.
 *
 * Desktop: split heading (columns 1 to 4) with tiles 2 per row in columns 5 to 12, or a stacked
 * heading with tiles across the 12 columns, 2 or 3 per row. A last tile alone in its row spans it.
 * Tablet: heading above, 2 tiles per row. Mobile: heading above, 1 tile per row.
 * Tile padding 24 on mobile, 32 from tablet. An optional photo sits above the heading across the grid.
 *
 * @param {object} props
 * @param {string} [props.title="See a Variety of Applications for Gaze Estimation"] max 3 lines in the split column (h2) or 4 (h3), no period
 * @param {string} [props.highlight=""] optional gradient phrase in the title (1 to 3 words)
 * @param {string} [props.lead] about 160 characters; empty hides it
 * @param {Array<object>} [props.items] 2 to 7 tiles, see applicationTile
 * @param {boolean} [props.showIcons=true]
 * @param {"gradient"|"blue"} [props.iconColor="gradient"] 32 px icons with the gradient stroke or in Cool Blue
 * @param {"sunken"|"default"|"light"} [props.ground="sunken"] sunken: white tiles on #F6F6F7 (Figma);
 *   light: #F6F6F7 tiles on white (Figma TF use cases, PoC what we do and services);
 *   default: white ground with outlined white tiles
 * @param {"split"|"stacked"} [props.layout="split"]
 * @param {2|3} [props.columns=2] tiles per row on desktop; 3 only with the stacked layout
 * @param {"h2"|"h3"} [props.titleSize="h2"] h3: the split heading at H3 size on desktop (Figma 28 px), still an H2 element
 * @param {{src: string, alt: string, width: number, height: number}|null} [props.image=null]
 *   photo above the heading across the grid (src for asset(): "section/file.webp"), natural ratio kept
 * @param {string} [props.id="applications-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const applications = ({
  title = "See a Variety of Applications for Gaze Estimation",
  highlight = "",
  lead = "A custom solution means that you can use a remote real-time eye tracking tool in various contexts. Take a look at some of the solutions.",
  items = APPLICATION_ITEMS,
  showIcons = true,
  iconColor = "gradient",
  ground = "sunken",
  layout = "split",
  columns = 2,
  titleSize = "h2",
  image = null,
  id = "applications-title",
  className = "",
} = {}) => {
  const stacked = layout === "stacked";
  const threeUp = stacked && Number(columns) === 3;
  return (
    `<section class="${cx(
      "dac-section",
      ground === "sunken" && "dac-section--sunken",
      ground === "default" && "dac-applications--outlined",
      ground === "light" && "dac-applications--light",
      "dac-applications",
      stacked && "dac-applications--stacked",
      threeUp && "dac-applications--3up",
      titleSize === "h3" && "dac-applications--title-h3",
      className,
    )}" aria-labelledby="${id}">` +
    `<div class="dac-container"><div class="dac-grid">` +
    (image && image.src
      ? `<figure class="dac-applications__media" data-reveal><img class="dac-applications__image" src="${asset(image.src)}" alt="${image.alt || ""}"` +
        (image.width ? ` width="${image.width}" height="${image.height}"` : "") +
        ` loading="lazy" decoding="async"></figure>`
      : "") +
    sectionHeading({ title, highlight, lead, layout: stacked ? "stacked" : "split", id }) +
    `<ul class="dac-applications__tiles">` +
    items.map((item) => applicationTile({ ...item, showIcon: showIcons, iconColor })).join("") +
    `</ul>` +
    `</div></div></section>`
  );
};
