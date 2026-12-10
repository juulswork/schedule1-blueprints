/** Client-side persistence and HTML sanitization helpers; use for validated localStorage state and safe template rendering. */

export const STORAGE_KEY = "s1_nerdyvikin_v11";
// Checked in order during load so users upgrading from older builds keep their progress.
const LEGACY_KEYS = ["s1_nerdyvikin_v10", "s1_nerdyvikin_v9"];
export const MAX_NOTE_LEN = 2000;

/**
 * Escapes HTML special characters to prevent XSS in template strings.
 * @param {*} str - Value coerced to string; null/undefined return `""`.
 * @returns {string} HTML-safe string.
 */
export function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Escapes a tile label while preserving `<br>` breaks used in multi-line grid cells.
 * @param {string} rawLabel - Raw label text from property blueprint data.
 * @returns {string} Sanitized HTML string with `<br>` tags restored.
 * @example formatTileLabel("Air Pot<br>Setup & Co") // "Air Pot<br>Setup &amp; Co"
 */
export function formatTileLabel(rawLabel) {
  if (!rawLabel) return "";
  return escapeHTML(rawLabel).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
}

/**
 * Whitelists and clamps untrusted parsed state against expected schema keys and bounds.
 * @param {*} parsed - Parsed JSON value from storage.
 * @param {number} propCount - Total property count used to bound `activeIdx`.
 * @returns {Object} Sanitized state object containing at least `activeIdx` and `theme`.
 * @example validateStateObject({ activeIdx: 99, motel_eq_0: true, bad: 1 }, 7) // { activeIdx: 0, theme: "dark", motel_eq_0: true }
 */
export function validateStateObject(parsed, propCount) {
  const clean = { activeIdx: 0, theme: "dark" };
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return clean;

  if (Number.isInteger(parsed.activeIdx) && parsed.activeIdx >= 0 && parsed.activeIdx < propCount) {
    clean.activeIdx = parsed.activeIdx;
  }
  if (parsed.theme === "light" || parsed.theme === "dark") {
    clean.theme = parsed.theme;
  }

  // Strict key patterns block unknown keys and prototype-polluting names from tampered storage.
  for (const [k, v] of Object.entries(parsed)) {
    if (/^[a-z]+_(eq|st)_\d{1,3}$/.test(k) && typeof v === "boolean") {
      clean[k] = v;
    } else if (/^note_[a-z]+$/.test(k) && typeof v === "string") {
      clean[k] = v.slice(0, MAX_NOTE_LEN);
    }
  }
  return clean;
}

/**
 * Loads saved state from localStorage (migrating legacy keys if needed) and validates it.
 * @param {number} propCount - Total property count for `activeIdx` bounds checking.
 * @returns {Object} Validated state object, or `{ activeIdx: 0, theme: "dark" }` on error.
 */
export function loadValidatedState(propCount) {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const oldKey of LEGACY_KEYS) {
        raw = localStorage.getItem(oldKey);
        if (raw) break;
      }
    }
    if (!raw) return { activeIdx: 0, theme: "dark" };
    return validateStateObject(JSON.parse(raw), propCount);
  } catch (err) {
    console.warn("State validation fallback:", err);
    return { activeIdx: 0, theme: "dark" };
  }
}

/**
 * Serializes and writes app state to localStorage, ignoring quota or privacy-mode errors.
 * @param {Object} stateObj - Current `appState.saved` object.
 * @returns {void}
 */
export function persistState(stateObj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
  } catch (err) {
    console.warn("Storage quota or access warning:", err);
  }
}

/**
 * Downloads the current state as a dated JSON backup file.
 * @param {Object} stateObj - State object to serialize.
 * @returns {void}
 */
export function exportStateBackup(stateObj) {
  const blob = new Blob([JSON.stringify(stateObj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `s1-blueprints-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
