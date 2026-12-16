// Helpers for stories and documentation pages only. Not part of the components.
// Classes here use the `sb-` prefix so they are never confused with `dac-` component classes.

/**
 * Wrap story markup on a light, sunken or dark ground with padding.
 * @param {string} html
 * @param {"light"|"sunken"|"dark"} [mode="light"]
 */
export const ground = (html, mode = "light") => `<div class="sb-ground sb-ground--${mode}">${html}</div>`;

/** Story decorator: put the story on a dark ground. */
export const onDark = (story) => ground(story(), "dark");

/** Story decorator: put the story on the sunken ground. */
export const onSunken = (story) => ground(story(), "sunken");

/** Story decorator: put the story inside the page container and the column grid. */
export const inGrid = (story) => `<div class="dac-container"><div class="dac-grid">${story()}</div></div>`;

/** Story decorator: put the story inside the page container. */
export const inContainer = (story) => `<div class="dac-container">${story()}</div>`;

/** Viewport globals for Tablet and Mobile stories. */
export const tablet = { viewport: { value: "tablet", isRotated: false } };
export const mobile = { viewport: { value: "mobile", isRotated: false } };

/** Copy text to the clipboard, with a fallback for non-secure contexts. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}
