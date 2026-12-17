import "./tech-stack.css";
import { sectionHeading } from "../../molecules/section-heading/section-heading.js";
import { icon as lucide } from "../../../utils/icon.js";
import { asset } from "../../../utils/asset.js";
import { cx, nbsp } from "../../../utils/html.js";

// Logo box in Figma (desktop): 122 x 72. Logo sizes below are in Figma pixels inside that box,
// so each logo keeps the optical size the designer gave it. Some files have transparent padding
// and are drawn slightly larger than the box (MinIO, Amazon S3, NVIDIA Jetson); the box clips them.
const BOX_W = 122;
const BOX_H = 72;

/**
 * Default categories: the Eye Tracking page (Figma 918:5375). Category icons are the same Lucide icons
 * as in Figma (Icon / Line, 32 px, brand gradient, 2 px stroke): brain-circuit, cog, cloud-cog,
 * chart-area, scan-search, database, monitor-smartphone.
 * Logos: files in public/img/tech-stack/, `size` is [width, height] in Figma pixels in the 122 x 72 box.
 */
export const TECH_STACK_CATEGORIES = [
  {
    icon: "brain-circuit",
    title: "Machine Learning &amp; AI",
    logos: [
      { name: "TensorFlow", src: "tech-stack/tensorflow.jpg", size: [98, 22] },
      { name: "PyTorch", src: "tech-stack/pytorch.png", size: [87, 22] },
      { name: "ONNX", src: "tech-stack/onnx.png", size: [86, 23] },
    ],
    others: ["Scikit-Learn", "OpenAI API", "OpenMMLab", "OpenVINO", "Safetensors", "SAM2", "DINO", "OpenCV", "Open3D"],
  },
  {
    icon: "cog",
    title: "MLOps",
    logos: [
      { name: "ClearML", src: "tech-stack/clearml.jpg", size: [83, 28] },
      { name: "DVC Studio", src: "tech-stack/dvc-studio.jpg", size: [78, 21] },
      { name: "MLflow", src: "tech-stack/mlflow.png", size: [74, 27] },
    ],
    others: ["Weights and Biases", "neptune.ai", "SIGOPT", "Optuna"],
  },
  {
    icon: "cloud-cog",
    title: "Cloud &amp; Data Platforms",
    logos: [
      { name: "AWS", src: "tech-stack/aws.png", size: [50, 30] },
      { name: "Google Cloud Platform", src: "tech-stack/google-cloud.png", size: [112, 69] },
      { name: "Microsoft Azure", src: "tech-stack/azure.png", size: [103, 17] },
    ],
    others: ["Apache Kafka", "Apache Spark", "Snowflake", "dbt", "Argo Workflows", "Matillion", "Airflow", "AWS Sagemaker"],
  },
  {
    icon: "chart-area",
    title: "Data Analytics",
    logos: [
      { name: "Matplotlib", src: "tech-stack/matplotlib.jpg", size: [105, 50] },
      { name: "pandas", src: "tech-stack/pandas.png", size: [95, 39] },
      { name: "NumPy", src: "tech-stack/numpy.png", size: [97, 45] },
    ],
    others: ["Scikit-Learn", "Polars", "Prometheus", "Grafana", "PowerBI", "Sweetviz", "Seaborn"],
  },
  {
    icon: "scan-search",
    title: "Explainable AI",
    logos: [
      { name: "GradCAM", src: "tech-stack/gradcam.jpg", size: [80, 20] },
      { name: "SHAP", src: "tech-stack/shap.jpg", size: [77, 28] },
      { name: "DeepLIFT", src: "tech-stack/deeplift.jpg", size: [88, 27] },
    ],
    others: ["LIME", "ELI5", "omniXAI"],
  },
  {
    icon: "database",
    title: "Data Management",
    logos: [
      { name: "DVC", src: "tech-stack/dvc.png", size: [76, 31] },
      { name: "MinIO", src: "tech-stack/minio.png", size: [134, 45] },
      { name: "Amazon S3", src: "tech-stack/amazon-s3.png", size: [125, 42] },
    ],
    others: [
      "PyTorch Lightning",
      "MongoDB",
      "Redis",
      "MySQL",
      "PostgreSQL",
      "MS SQL Server",
      "Talend",
      "DWH &amp; Data Lakes",
      "Databricks",
      "Azure Blob Storage",
      "CVAT",
    ],
  },
  {
    icon: "monitor-smartphone",
    title: "Edge ML",
    logos: [
      { name: "TensorFlow Lite", src: "tech-stack/tensorflow-lite.png", size: [98, 15] },
      { name: "Coral", src: "tech-stack/coral.png", size: [62, 19] },
      { name: "NVIDIA Jetson", src: "tech-stack/nvidia-jetson.jpg", size: [129, 67] },
    ],
    others: ["Nvidia TAO", "Edge Impulse", "PyTorch mobile", "Embedded systems integration"],
  },
];

const percent = (value, total) => `${Math.round((value / total) * 1000) / 10}%`;

/**
 * One logo in its fixed box: logo in color, no outline around it.
 * @param {object} props
 * @param {string} props.name tool name, used as the alt text
 * @param {string} props.src path for asset()
 * @param {[number, number]} [props.size] [width, height] in Figma pixels in the 122 x 72 box; default 98 x 40
 */
export const techLogo = ({ name, src, size = [98, 40] }) =>
  `<li class="dac-tech-stack__logo" style="--logo-w: ${percent(size[0], BOX_W)}; --logo-h: ${percent(size[1], BOX_H)}">` +
  `<img src="${asset(src)}" alt="${name}" loading="lazy" decoding="async">` +
  `</li>`;

/**
 * One category row: Lucide icon and H3 title, up to 3 main logos, a list of other tools.
 * @param {object} props
 * @param {string} [props.icon=""] Lucide name (Foundations / Icons); empty hides the icon
 * @param {string} props.title 1 line on desktop (about 24 characters)
 * @param {Array<{name: string, src: string, size?: [number, number]}>} [props.logos] up to 3
 * @param {string[]} [props.others] other tools, shown as one line of text separated by ·
 */
export const techCategory = ({ icon = "", title, logos = [], others = [] }) =>
  `<li class="dac-tech-stack__row" data-reveal>` +
  `<div class="dac-tech-stack__head">` +
  (icon ? `<span class="dac-tech-stack__icon">${lucide(icon, { size: 32, gradient: true })}</span>` : "") +
  `<h3 class="dac-tech-stack__title">${nbsp(title)}</h3>` +
  `</div>` +
  (logos.length
    ? `<ul class="dac-tech-stack__logos" aria-label="Main tools">${logos.slice(0, 3).map(techLogo).join("")}</ul>`
    : "") +
  (others.length
    ? `<ul class="dac-tech-stack__others" aria-label="Other tools">${others
        .map((tool) => `<li class="dac-tech-stack__other">${tool}</li>`)
        .join("")}</ul>`
    : "") +
  `</li>`;

/**
 * Tech stack: section heading and a table of categories (Figma 918:5375 desktop, 918:5794 mobile).
 * Desktop: 3 columns per row on the 12-column grid (category 1 to 4, logos 5 to 8, other tools 9 to 12).
 * Tablet: 2 columns (category 1 to 3, logos and other tools 4 to 8). Mobile: 1 column, stacked.
 *
 * @param {object} props
 * @param {string} [props.title="Our Technology Stack"] H2, no period
 * @param {string} [props.lead=""] optional intro under the title; empty hides it
 * @param {Array<object>} [props.categories] see techCategory(); 3 to 8 rows
 * @param {string} [props.id="tech-stack-title"] id of the H2, used by aria-labelledby
 * @param {string} [props.className=""]
 */
export const techStack = ({
  title = "Our Technology Stack",
  lead = "",
  categories = TECH_STACK_CATEGORIES,
  id = "tech-stack-title",
  className = "",
} = {}) =>
  `<section class="${cx("dac-section", "dac-tech-stack", className)}" aria-labelledby="${id}">` +
  `<div class="dac-container"><div class="dac-grid">` +
  sectionHeading({ title, lead, layout: "stacked", id }) +
  `<ul class="dac-tech-stack__table">${categories.map(techCategory).join("")}</ul>` +
  `</div></div></section>`;
