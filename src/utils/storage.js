import { MAX_NOTE_LEN } from "./security.js";

const STORAGE_KEY = "s1_nerdyvikin_v11";
const LEGACY_KEYS = ["s1_nerdyvikin_v10", "s1_nerdyvikin_v9"];

export function loadValidatedState(propCount) {
  const clean = { activeIdx: 0, theme: "dark" };
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const oldKey of LEGACY_KEYS) {
        raw = localStorage.getItem(oldKey);
        if (raw) break;
      }
    }
    if (!raw) return clean;

    const parsed = JSON.parse(raw);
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
  } catch (err) {
    console.warn("State validation fallback:", err);
  }
  return clean;
}

export function persistState(stateObj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
  } catch (err) {
    console.warn("Storage quota or access warning:", err);
  }
}
