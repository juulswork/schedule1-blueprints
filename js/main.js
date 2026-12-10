window.addEventListener("error", (event) => {
  const main = document.querySelector(".main");
  if (main) {
    const box = document.createElement("pre");
    box.style.cssText = "background:#3b0d0d;color:#fecaca;border:1px solid #f87171;padding:12px;border-radius:8px;margin-bottom:14px;white-space:pre-wrap;font-size:12px;";
    box.textContent = `Script Error: ${event.message}\n${event.filename || ""}:${event.lineno || ""}`;
    main.prepend(box);
  }
});

window.addEventListener("unhandledrejection", (event) => {
  const main = document.querySelector(".main");
  if (main) {
    const box = document.createElement("pre");
    box.style.cssText = "background:#3b0d0d;color:#fecaca;border:1px solid #f87171;padding:12px;border-radius:8px;margin-bottom:14px;white-space:pre-wrap;font-size:12px;";
    box.textContent = `Module Load Error: ${event.reason?.message || event.reason || "Unknown error"}`;
    main.prepend(box);
  }
});



/** Application entry point: boots persisted state, wires global DOM/PWA listeners, and renders on load. */

import { PROPERTIES } from "./data/properties.js";
import { loadValidatedState, persistState, MAX_NOTE_LEN } from "./modules/storage.js";
import { changeZoom, resetZoom, fitZoom, clearPin } from "./modules/tileGrid.js";
import {
  popElement,
  applyTheme,
  toggleTheme,
  updateProgressIndicators,
  toggleChecklistItem,
  openEmpireModal,
  closeModal,
  toggleFunctionSpotlight,
  togglePrimaryMapHighlight,
  toggleLegendHighlight,
  copyChapterInfo,
  selectProperty,
  render
} from "./modules/ui.js";

const initialSaved = loadValidatedState(PROPERTIES.length);

const appState = {
  saved: initialSaved,
  activeIdx: initialSaved.activeIdx,
  zoomScale: 1.0,
  activeHighlightFns: null,
  spotlightOpen: false,
  pinnedCellEl: null
};

let deferredInstallPrompt = null;
let noteSaveTimer = null;

/* PWA Install Prompt Listeners: defer native prompt so the sidebar button can trigger it on demand. */
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const badge = document.getElementById("installBadge");
  if (badge) badge.textContent = "Install Now";
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  const btn = document.getElementById("installAppBtn");
  if (btn) btn.style.display = "none";
});

function handleInstallClick() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => {
      deferredInstallPrompt = null;
    });
    return;
  }
  // Fallback for browsers without beforeinstallprompt (e.g. iOS Safari).
  const modal = document.getElementById("installModal");
  if (modal) modal.classList.add("open");
}

function resetProgress() {
  if (!window.confirm("Reset all checked items and custom notes?")) return;
  // Preserve UI context (theme and current tab) while wiping checklist items and notes.
  const keepTheme = appState.saved.theme;
  const keepIdx = appState.activeIdx;
  appState.saved = { theme: keepTheme, activeIdx: keepIdx };
  persistState(appState.saved);
  render(appState);
}

/* Global Delegated Event Listeners */
document.getElementById("brandIconBtn").addEventListener("click", () => openEmpireModal(appState));
document.getElementById("brandTitleHeading").addEventListener("click", () => openEmpireModal(appState));

document.getElementById("brandSubBtn").addEventListener("click", () => {
  popElement(document.getElementById("brandSubBtn").querySelector("img"));
  const box = document.getElementById("empireMiniStats");
  if (box) {
    updateProgressIndicators(appState);
    box.classList.toggle("open");
  }
});

document.getElementById("themeToggleBtn").addEventListener("click", () => toggleTheme(appState));
document.getElementById("installAppBtn").addEventListener("click", handleInstallClick);
document.getElementById("resetProgressBtn").addEventListener("click", resetProgress);
document.getElementById("propTitleIconBtn").addEventListener("click", () => toggleFunctionSpotlight(appState));

document.getElementById("navContainer").addEventListener("click", (e) => {
  const btn = e.target.closest(".nav-btn[data-prop-idx]");
  if (btn) selectProperty(appState, Number(btn.dataset.propIdx));
});

document.getElementById("subtitle").addEventListener("click", (e) => {
  const copyBtn = e.target.closest("#copyChapterChip");
  if (copyBtn) {
    copyChapterInfo(appState, copyBtn);
    return;
  }
  if (e.target.closest("#subRoleChip")) {
    toggleFunctionSpotlight(appState);
  }
});

document.getElementById("functionSpotlight").addEventListener("click", (e) => {
  if (e.target.closest("#spotlightHighlightBtn")) {
    togglePrimaryMapHighlight(appState);
  }
});

document.getElementById("layoutContainer").addEventListener("click", (e) => {
  const activeProp = PROPERTIES[appState.activeIdx];
  const zoomBtn = e.target.closest(".zoom-btn[data-zoom-action]");
  if (zoomBtn) {
    const act = zoomBtn.dataset.zoomAction;
    if (act === "out") changeZoom(appState, activeProp, -0.15);
    else if (act === "in") changeZoom(appState, activeProp, 0.15);
    else if (act === "reset") resetZoom(appState, activeProp);
    else if (act === "fit") fitZoom(appState, activeProp);
    return;
  }
  const legBtn = e.target.closest(".legend-btn[data-fn]");
  if (legBtn) {
    toggleLegendHighlight(appState, legBtn.dataset.fn);
    return;
  }
  if (e.target.closest("#clearPinBtn")) {
    clearPin(appState, activeProp);
  }
});

document.addEventListener("change", (e) => {
  const chk = e.target.closest("input[type='checkbox'][data-chk-prop]");
  if (!chk) return;
  toggleChecklistItem(appState, chk.dataset.chkProp, chk.dataset.chkType, Number(chk.dataset.chkIdx), chk);
});

/* Debounced Note Auto-Save (300ms) to avoid writing localStorage on every keystroke. */
document.getElementById("userNotes").addEventListener("input", (e) => {
  const val = e.target.value.slice(0, MAX_NOTE_LEN);
  const countEl = document.getElementById("noteCharCount");
  const statusTag = document.getElementById("notesStatusTag");
  if (countEl) countEl.textContent = `${val.length} / ${MAX_NOTE_LEN}`;
  if (statusTag) statusTag.textContent = "Saving...";

  clearTimeout(noteSaveTimer);
  noteSaveTimer = setTimeout(() => {
    const propId = PROPERTIES[appState.activeIdx].id;
    appState.saved[`note_${propId}`] = val;
    persistState(appState.saved);
    if (statusTag) statusTag.textContent = "Auto-Saved";
  }, 300);
});

/* Modal backdrop, close buttons & Empire Quick-Jump delegation */
document.addEventListener("click", (e) => {
  const closeBtn = e.target.closest("[data-close-modal]");
  if (closeBtn) {
    closeModal(closeBtn.dataset.closeModal);
    return;
  }
  if (e.target.classList.contains("modal-backdrop") && e.target.id) {
    closeModal(e.target.id);
    return;
  }
  const jumpTile = e.target.closest(".empire-tile[data-jump-idx]");
  if (jumpTile) {
    selectProperty(appState, Number(jumpTile.dataset.jumpIdx));
    closeModal("empireModal");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("empireModal");
    closeModal("installModal");
  }
});

// Hide install button when running as an installed PWA (checks standard display-mode and iOS Safari flag).
if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
  const btn = document.getElementById("installAppBtn");
  if (btn) btn.style.display = "none";
}

/* Boot Application */
applyTheme(appState.saved.theme);
render(appState);
