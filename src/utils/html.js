// Small string helpers for the template functions.

/**
 * Put a non-breaking space before the last word, so it never stands alone on a line.
 * Tag aware: whitespace inside HTML tags is ignored.
 * @param {string} text plain text or HTML
 */
export function nbsp(text = "") {
  const source = String(text);
  const trimmed = source.trimEnd();
  let inTag = false;
  let start = -1;
  let end = -1;
  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];
    if (char === "<") inTag = true;
    else if (char === ">") inTag = false;
    else if (!inTag && /\s/.test(char)) {
      if (i !== end) start = i;
      end = i + 1;
    }
  }
  if (start < 0) return source;
  return trimmed.slice(0, start) + "&nbsp;" + trimmed.slice(end);
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Wrap the first occurrence of a key phrase in the gradient highlight.
 * Use on one phrase of 1 to 3 words in an H1 or H2 only.
 * @param {string} text heading text
 * @param {string} phrase the phrase to highlight; empty returns the text unchanged
 */
export function highlight(text = "", phrase = "") {
  if (!phrase) return text;
  const pattern = new RegExp(escapeRegExp(phrase));
  return String(text).replace(pattern, (match) => `<span class="dac-highlight">${match}</span>`);
}

/**
 * Join class names, skipping falsy values. Arrays are flattened.
 * cx("dac-button", isDark && "dac-button--dark") -> "dac-button dac-button--dark"
 */
export function cx(...classes) {
  return classes.flat(Infinity).filter(Boolean).join(" ");
}
