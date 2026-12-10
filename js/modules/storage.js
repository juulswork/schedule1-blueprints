export const STORAGE_KEY = "s1_nerdyvikin_v11";
const LEGACY_KEYS = ["s1_nerdyvikin_v10", "s1_nerdyvikin_v9"];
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

/* Allow only safe <br> tags inside static tile cell labels */
export function formatTileLabel(rawLabel) {
  if (!rawLabel) return "";
  return escapeHTML(rawLabel).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
}

export function validateStateObject(parsed, propCount) {
  const clean = { activeIdx: 0, theme: "dark" };
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return clean;

  if (Number.isInteger(parsed.activeIdx) && parsed.activeIdx >= 0 && parsed.activeIdx < propCount) {
    clean.activeIdx = parsed.activeIdx;
  }
  if (parsed.theme === "light" || parsed.theme === "dark") {
    clean.theme = parsed.theme;
  }

  for (const [k, v] of Object.entries(parsed)) {
    if (/^[a-z]+_(eq|st)_\d{1,3}$/.test(k) && typeof v === "boolean") {
      clean[k] = v;
    } else if (/^note_[a-z]+$/.test(k) && typeof v === "string") {
      clean[k] = v.slice(0, MAX_NOTE_LEN);
    }
  }
  return clean;
}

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

export function persistState(stateObj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
  } catch (err) {
    console.warn("Storage quota or access warning:", err);
  }
}

export function exportStateBackup(stateObj) {
  const blob = new Blob([JSON.stringify(stateObj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `s1-blueprints-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
