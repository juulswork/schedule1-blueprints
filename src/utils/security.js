export const MAX_NOTE_LEN = 2000;

export function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Allow only safe <br> tags inside static tile cell labels */
export function formatTileLabel(rawLabel) {
  if (!rawLabel) return "";
  return escapeHTML(rawLabel).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
}
