/** DOM rendering and interaction handlers for themes, checklists, navigation, modals, and tile highlights. */

import { PROPERTIES } from "../data/properties.js";
import { iconUrl } from "../data/icons.js";
import { escapeHTML, persistState, MAX_NOTE_LEN } from "./storage.js";
import { renderTileMap, bindMapInteractions } from "./tileGrid.js";

/**
 * Re-triggers the CSS `.pop-anim` bounce animation on an element.
 * @param {HTMLElement|null} el - Target element; no-op when null.
 * @returns {void}
 */
export function popElement(el) {
  if (!el) return;
  el.classList.remove("pop-anim");
  // Defer re-adding one frame so the browser resets and restarts the CSS animation.
  requestAnimationFrame(() => {
    el.classList.add("pop-anim");
  });
}

/**
 * Applies `"light"` or `"dark"` theme attributes, sidebar labels, and mobile PWA theme-color meta.
 * @param {"light"|"dark"} theme - Theme name.
 * @returns {void}
 */
export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const label = document.getElementById("themeLabel");
  const action = document.getElementById("themeAction");
  const metaTheme = document.getElementById("metaThemeColor");
  if (theme === "light") {
    if (label) label.textContent = "🌱 Botanical";
    if (action) action.textContent = "Dark Mode";
    if (metaTheme) metaTheme.setAttribute("content", "#eef7f1");
  } else {
    if (label) label.textContent = "🌿 Emerald";
    if (action) action.textContent = "Light Mode";
    if (metaTheme) metaTheme.setAttribute("content", "#06120b");
  }
}

/**
 * Toggles between dark and light themes, persists the choice, and updates the DOM.
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function toggleTheme(appState) {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  appState.saved.theme = next;
  persistState(appState.saved);
  applyTheme(next);
}

/**
 * Computes checklist completion counts and percentage for a single property.
 * @param {Object} savedState - Persisted `appState.saved` map.
 * @param {Object} prop - Property entry from `PROPERTIES`.
 * @returns {{total: number, done: number, pct: number}} Completion metrics.
 */
export function getPropertyProgress(savedState, prop) {
  let total = 0;
  let done = 0;
  prop.equipment.forEach((_, i) => {
    total++;
    if (savedState[`${prop.id}_eq_${i}`]) done++;
  });
  prop.stocking.forEach((_, i) => {
    total++;
    if (savedState[`${prop.id}_st_${i}`]) done++;
  });
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

/**
 * Aggregates checklist completion counts and percentage across all properties.
 * @param {Object} savedState - Persisted `appState.saved` map.
 * @returns {{total: number, done: number, pct: number}} Empire-wide completion metrics.
 */
export function getEmpireChecklistStats(savedState) {
  let total = 0;
  let done = 0;
  PROPERTIES.forEach(p => {
    const stats = getPropertyProgress(savedState, p);
    total += stats.total;
    done += stats.done;
  });
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

/**
 * Refreshes the empire mini-stats panel, active sidebar progress bar, and Equipment/Stocking counters.
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function updateProgressIndicators(appState) {
  const p = PROPERTIES[appState.activeIdx];
  const propStats = getPropertyProgress(appState.saved, p);
  const empireStats = getEmpireChecklistStats(appState.saved);

  const miniBox = document.getElementById("empireMiniStats");
  if (miniBox) {
    miniBox.innerHTML = `
      <div class="empire-progress-head">
        <span>Empire Build Progress</span>
        <span class="pct">${empireStats.done}/${empireStats.total} (${empireStats.pct}%)</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${empireStats.pct}%"></div>
      </div>
      <div style="margin-top:6px; font-size:0.71rem; color:var(--muted);">
        7 Properties • 44 Total Staff • Motel Boost → Hyland Manor
      </div>
    `;
  }

  const activeNavFill = document.querySelector(`.nav-btn[data-prop-idx="${appState.activeIdx}"] .nav-mini-fill`);
  if (activeNavFill) {
    activeNavFill.style.width = `${propStats.pct}%`;
  }

  let eqDone = 0;
  p.equipment.forEach((_, i) => { if (appState.saved[`${p.id}_eq_${i}`]) eqDone++; });
  let stDone = 0;
  p.stocking.forEach((_, i) => { if (appState.saved[`${p.id}_st_${i}`]) stDone++; });

  const equipTag = document.getElementById("equipTag");
  const stockTag = document.getElementById("stockTag");
  if (equipTag) equipTag.textContent = `${eqDone}/${p.equipment.length} Done`;
  if (stockTag) stockTag.textContent = `${stDone}/${p.stocking.length} Done`;
}

/**
 * Persists a checklist toggle and updates row styling and progress indicators.
 * @param {Object} appState - Shared application state.
 * @param {string} propId - Property ID prefix (e.g. `"motel"`).
 * @param {"eq"|"st"} type - Checklist bucket (`"eq"` for equipment, `"st"` for stocking).
 * @param {number} idx - Zero-based item index within the checklist.
 * @param {HTMLInputElement} checkboxEl - Toggled checkbox element.
 * @returns {void}
 * @example toggleChecklistItem(appState, "motel", "eq", 0, checkbox)
 */
export function toggleChecklistItem(appState, propId, type, idx, checkboxEl) {
  const key = `${propId}_${type}_${idx}`;
  appState.saved[key] = Boolean(checkboxEl.checked);
  persistState(appState.saved);
  const tr = checkboxEl.closest("tr");
  if (tr) tr.classList.toggle("done", appState.saved[key]);
  updateProgressIndicators(appState);
}

/**
 * Populates the 7-property quick-jump modal with live completion percentages and opens it.
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function openEmpireModal(appState) {
  popElement(document.getElementById("brandIconBtn"));
  const grid = document.getElementById("empireModalGrid");
  if (grid) {
    grid.innerHTML = PROPERTIES.map((p, idx) => {
      const stats = getPropertyProgress(appState.saved, p);
      return `
        <button type="button" class="empire-tile ${idx === appState.activeIdx ? "active" : ""}" data-jump-idx="${idx}">
          <img src="${iconUrl(p.iconKey)}" alt="${escapeHTML(p.role)}" loading="lazy" decoding="async" />
          <div class="empire-tile-info">
            <strong>${escapeHTML(p.name)}</strong>
            <span>${escapeHTML(p.role)} • ${escapeHTML(p.cost)} (${stats.pct}%)</span>
          </div>
        </button>
      `;
    }).join("");
  }
  const modal = document.getElementById("empireModal");
  if (modal) modal.classList.add("open");
}

/**
 * Closes a modal backdrop by DOM id.
 * @param {string} modalId - Element ID of the modal backdrop.
 * @returns {void}
 */
export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("open");
}

/**
 * Syncs the pipeline spotlight banner, tile grid highlight/dimming classes, and legend active states.
 * @param {Object} appState - Shared application state (`spotlightOpen`, `activeHighlightFns`).
 * @returns {void}
 */
export function syncSpotlightAndHighlights(appState) {
  const p = PROPERTIES[appState.activeIdx];
  const spotEl = document.getElementById("functionSpotlight");
  const titleBtn = document.getElementById("propTitleIconBtn");
  const roleChip = document.getElementById("subRoleChip");
  const grid = document.getElementById("activeTileGrid");

  if (spotEl) {
    spotEl.classList.toggle("open", appState.spotlightOpen);
    spotEl.innerHTML = `
      <div class="spotlight-main">
        <img src="${iconUrl(p.iconKey)}" alt="${escapeHTML(p.role)}" decoding="async" />
        <div class="spotlight-text">
          <strong>${escapeHTML(p.role)} Pipeline:</strong> ${escapeHTML(p.pipeline)}
        </div>
      </div>
      <button type="button" class="zoom-btn ${appState.activeHighlightFns ? "lock-active" : ""}" id="spotlightHighlightBtn">
        ${appState.activeHighlightFns ? "Clear Highlight" : "Highlight Core Tiles"}
      </button>
    `;
  }

  if (titleBtn) titleBtn.classList.toggle("spotlight-active", appState.spotlightOpen || Boolean(appState.activeHighlightFns));
  if (roleChip) roleChip.classList.toggle("active", Boolean(appState.activeHighlightFns));

  if (grid) {
    const hasHl = Array.isArray(appState.activeHighlightFns) && appState.activeHighlightFns.length > 0;
    grid.classList.toggle("has-highlight", hasHl);
    // Toggle classes in place instead of re-rendering the map so zoom, scroll, and pinned state persist.
    const cells = grid.getElementsByClassName("tile-cell");
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const fn = cell.dataset.fn;
      cell.classList.toggle("highlighted", hasHl && Boolean(fn) && appState.activeHighlightFns.includes(fn));
    }
  }

  document.querySelectorAll(".legend-btn").forEach(btn => {
    const fn = btn.dataset.fn;
    btn.classList.toggle("active", Array.isArray(appState.activeHighlightFns) && Boolean(fn) && appState.activeHighlightFns.includes(fn));
  });
}

/**
 * Toggles the property's pipeline spotlight drawer and highlights its `primaryFns` tiles while open.
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function toggleFunctionSpotlight(appState) {
  popElement(document.getElementById("propTitleIconBtn"));
  appState.spotlightOpen = !appState.spotlightOpen;
  const p = PROPERTIES[appState.activeIdx];
  appState.activeHighlightFns = appState.spotlightOpen ? [...p.primaryFns] : null;
  syncSpotlightAndHighlights(appState);
}

/**
 * Toggles highlighting for all of the active property's `primaryFns` tiles on the map.
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function togglePrimaryMapHighlight(appState) {
  const p = PROPERTIES[appState.activeIdx];
  const isSame = Array.isArray(appState.activeHighlightFns)
    && appState.activeHighlightFns.length === p.primaryFns.length
    && p.primaryFns.every(fn => appState.activeHighlightFns.includes(fn));
  appState.activeHighlightFns = isSame ? null : [...p.primaryFns];
  syncSpotlightAndHighlights(appState);
}

/**
 * Toggles single-function map highlighting when clicking a legend button.
 * @param {Object} appState - Shared application state.
 * @param {string} fnKey - Tile function key (`data-fn` attribute).
 * @returns {void}
 */
export function toggleLegendHighlight(appState, fnKey) {
  if (!fnKey) return;
  const isSame = Array.isArray(appState.activeHighlightFns) && appState.activeHighlightFns.length === 1 && appState.activeHighlightFns[0] === fnKey;
  appState.activeHighlightFns = isSame ? null : [fnKey];
  syncSpotlightAndHighlights(appState);
}

/**
 * Copies the active property's video chapter timestamp and description to the clipboard with temporary button feedback.
 * @param {Object} appState - Shared application state.
 * @param {HTMLElement} btn - Clicked chapter chip button containing a `<span>` label.
 * @returns {void}
 */
export function copyChapterInfo(appState, btn) {
  const p = PROPERTIES[appState.activeIdx];
  popElement(btn.querySelector("img"));
  const txt = `${p.name} (${p.chapterTime}) — ${p.chapterDesc}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    // Ignore permission rejections in restricted/non-HTTPS contexts rather than surfacing an unhandled rejection.
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  const span = btn.querySelector("span");
  if (span) {
    const old = span.textContent;
    span.textContent = "Copied timestamp!";
    setTimeout(() => { span.textContent = old; }, 1200);
  }
}

/**
 * Switches the active property, resets transient map view state (highlights, spotlight, pin, zoom), and re-renders.
 * @param {Object} appState - Shared application state.
 * @param {number} idx - Zero-based index into `PROPERTIES`.
 * @returns {void}
 */
export function selectProperty(appState, idx) {
  if (idx < 0 || idx >= PROPERTIES.length) return;
  appState.activeIdx = idx;
  appState.saved.activeIdx = idx;
  appState.activeHighlightFns = null;
  appState.spotlightOpen = false;
  appState.pinnedCellEl = null;
  appState.zoomScale = 1.0;
  persistState(appState.saved);
  render(appState);
}

/**
 * Renders the sidebar property navigation list with per-property checklist progress bars.
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function renderNav(appState) {
  const nav = document.getElementById("navContainer");
  if (!nav) return;
  nav.innerHTML = PROPERTIES.map((p, idx) => {
    const stats = getPropertyProgress(appState.saved, p);
    return `
      <button type="button" class="nav-btn ${idx === appState.activeIdx ? "active" : ""}" data-prop-idx="${idx}">
        <div class="nav-top-row">
          <span class="nav-left">
            <span class="nav-icon-wrap">
              <img src="${iconUrl(p.iconKey)}" alt="${escapeHTML(p.role)}" loading="lazy" decoding="async" />
            </span>
            <span>${escapeHTML(p.name)}</span>
          </span>
          <span class="sub">${escapeHTML(p.role)}</span>
        </div>
        <div class="nav-mini-bar" title="Facility checklist completion: ${stats.pct}%">
          <div class="nav-mini-fill" style="width:${stats.pct}%"></div>
        </div>
      </button>
    `;
  }).join("");
}

/**
 * Performs a full DOM render for the active property (nav, header, map, filters, checklists, routes, tips, and notes).
 * @param {Object} appState - Shared application state.
 * @returns {void}
 */
export function render(appState) {
  renderNav(appState);
  const p = PROPERTIES[appState.activeIdx];
  document.getElementById("title").textContent = p.name;

  const titleImg = document.getElementById("propTitleIconImg");
  if (titleImg) {
    titleImg.src = iconUrl(p.iconKey);
    titleImg.alt = p.role;
  }

  const mapHeaderImg = document.getElementById("mapHeaderIcon");
  if (mapHeaderImg) mapHeaderImg.src = iconUrl(p.iconKey);

  document.getElementById("subtitle").innerHTML = `
    <button type="button" class="sub-chip" id="copyChapterChip" title="Click to copy video timestamp & chapter name">
      <img src="${iconUrl("video")}" alt="Timestamp" decoding="async" />
      <span>${escapeHTML(p.chapterTime)}</span>
    </button>
    <button type="button" class="sub-chip" id="subRoleChip" title="Click to view pipeline & highlight core tiles on the raw grid">
      <img src="${iconUrl(p.iconKey)}" alt="${escapeHTML(p.role)}" decoding="async" />
      <span>${escapeHTML(p.chapterDesc)}</span>
    </button>
  `;

  document.getElementById("statPills").innerHTML = `
    <div class="pill">
      <span class="lbl">Setup Cost</span>
      <strong>${escapeHTML(p.cost)}</strong>
    </div>
    <div class="pill">
      <span class="lbl">Staffing</span>
      <strong>${escapeHTML(p.staffSummary)}</strong>
    </div>
  `;

  const layoutBox = document.getElementById("layoutContainer");
  document.getElementById("mapTag").textContent = `${p.tileMap.cols}×${p.tileMap.rows} Raw Grid`;
  layoutBox.innerHTML = renderTileMap(p, appState.zoomScale);
  // Re-apply active highlights immediately after the fresh grid DOM is mounted.
  bindMapInteractions(appState, p, () => syncSpotlightAndHighlights(appState));

  document.getElementById("filtersContainer").innerHTML = p.filters.map(f => `
    <div class="filter-item">
      <div class="fname">${escapeHTML(f.name)}</div>
      <div class="fdesc">${escapeHTML(f.desc)}</div>
    </div>
  `).join("");

  document.getElementById("equipBody").innerHTML = p.equipment.map((e, i) => {
    const checked = Boolean(appState.saved[`${p.id}_eq_${i}`]);
    return `<tr class="${checked ? "done" : ""}">
      <td><input type="checkbox" ${checked ? "checked" : ""} data-chk-prop="${escapeHTML(p.id)}" data-chk-type="eq" data-chk-idx="${i}" /></td>
      <td>${escapeHTML(e.name)}</td>
      <td><span class="qty-badge">${escapeHTML(e.qty)}</span></td>
    </tr>`;
  }).join("");

  document.getElementById("stockBody").innerHTML = p.stocking.map((s, i) => {
    const checked = Boolean(appState.saved[`${p.id}_st_${i}`]);
    return `<tr class="${checked ? "done" : ""}">
      <td><input type="checkbox" ${checked ? "checked" : ""} data-chk-prop="${escapeHTML(p.id)}" data-chk-type="st" data-chk-idx="${i}" /></td>
      <td>${escapeHTML(s.name)}<span class="vendor-tag">${escapeHTML(s.vendor)}</span></td>
      <td><span class="qty-badge">${escapeHTML(s.qty)}</span></td>
    </tr>`;
  }).join("");

  document.getElementById("routesContainer").innerHTML = p.routes.map(r => `
    <div class="route-box">
      <div class="route-header"><span class="role-badge">${escapeHTML(r.role)}</span><strong>${escapeHTML(r.title)}</strong></div>
      <ul class="route-steps">${r.steps.map(st => `<li>${escapeHTML(st)}</li>`).join("")}</ul>
    </div>
  `).join("");

  document.getElementById("tipsList").innerHTML = p.tips.map(t => `<li>${escapeHTML(t)}</li>`).join("");

  const notesEl = document.getElementById("userNotes");
  const countEl = document.getElementById("noteCharCount");
  const noteText = appState.saved[`note_${p.id}`] || "";
  if (notesEl) notesEl.value = noteText;
  if (countEl) countEl.textContent = `${noteText.length} / ${MAX_NOTE_LEN}`;

  updateProgressIndicators(appState);
}
