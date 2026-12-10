import { PROPERTIES } from "./data/properties.js";
import { escapeHTML, MAX_NOTE_LEN } from "./utils/security.js";
import { loadValidatedState, persistState } from "./utils/storage.js";
import { iconUrl } from "./utils/icons.js";
import { initPWA, setupInstallPrompt } from "./utils/pwa.js";
import { TileMapController } from "./components/tileMap.js";

/* =========================================================================
 * APPLICATION STATE
 * ========================================================================= */
let savedState = loadValidatedState(PROPERTIES.length);
let activeIdx = savedState.activeIdx;
let activeHighlightFns = null;
let spotlightOpen = false;
let batchMultiplier = 1;
let groupStockByVendor = false;
let noteSaveTimer = null;
let resetConfirmTimer = null;
let resizeTimer = null;

const tileMap = new TileMapController(document.getElementById("layoutContainer"));

function popElement(el) {
  if (!el) return;
  el.classList.remove("pop-anim");
  requestAnimationFrame(() => el.classList.add("pop-anim"));
}

function setDrawerOpen(isOpen) {
  const sidebar = document.getElementById("appSidebar");
  const backdrop = document.getElementById("drawerBackdrop");
  const menuBtn = document.getElementById("mobileDrawerToggleBtn");
  if (!sidebar || !backdrop) return;
  sidebar.classList.toggle("drawer-open", isOpen);
  backdrop.classList.toggle("open", isOpen);
  backdrop.setAttribute("aria-hidden", String(!isOpen));
  if (menuBtn) menuBtn.setAttribute("aria-expanded", String(isOpen));
}

/* =========================================================================
 * THEME
 * ========================================================================= */
function applyTheme(theme) {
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

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  savedState.theme = next;
  persistState(savedState);
  applyTheme(next);
}

/* =========================================================================
 * PROGRESS & CHECKLISTS
 * ========================================================================= */
function getPropertyProgress(prop) {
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

function getEmpireChecklistStats() {
  let total = 0;
  let done = 0;
  PROPERTIES.forEach((p) => {
    const stats = getPropertyProgress(p);
    total += stats.total;
    done += stats.done;
  });
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function updateProgressIndicators() {
  const p = PROPERTIES[activeIdx];
  const propStats = getPropertyProgress(p);
  const empireStats = getEmpireChecklistStats();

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

  const activeNavFill = document.querySelector(`.nav-btn[data-prop-idx="${activeIdx}"] .nav-mini-fill`);
  if (activeNavFill) activeNavFill.style.width = `${propStats.pct}%`;

  let eqDone = 0;
  p.equipment.forEach((_, i) => { if (savedState[`${p.id}_eq_${i}`]) eqDone++; });
  let stDone = 0;
  p.stocking.forEach((_, i) => { if (savedState[`${p.id}_st_${i}`]) stDone++; });

  const equipTag = document.getElementById("equipTag");
  const stockTag = document.getElementById("stockTag");
  if (equipTag) equipTag.textContent = `${eqDone}/${p.equipment.length} Done`;
  if (stockTag) stockTag.textContent = `${stDone}/${p.stocking.length} Done`;
}

function toggleChecklistItem(propId, type, idx, checkboxEl) {
  const key = `${propId}_${type}_${idx}`;
  savedState[key] = Boolean(checkboxEl.checked);
  persistState(savedState);
  const tr = checkboxEl.closest("tr");
  if (tr) tr.classList.toggle("done", savedState[key]);
  updateProgressIndicators();
}

/* =========================================================================
 * MODALS, SPOTLIGHT & NAVIGATION
 * ========================================================================= */
function openEmpireModal() {
  popElement(document.getElementById("brandIconBtn"));
  const grid = document.getElementById("empireModalGrid");
  if (grid) {
    grid.innerHTML = PROPERTIES.map((p, idx) => {
      const stats = getPropertyProgress(p);
      return `
        <button type="button" class="empire-tile ${idx === activeIdx ? "active" : ""}" data-jump-idx="${idx}">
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

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("open");
}

function selectProperty(idx) {
  if (idx < 0 || idx >= PROPERTIES.length) return;
  activeIdx = idx;
  savedState.activeIdx = idx;
  activeHighlightFns = null;
  spotlightOpen = false;
  tileMap.resetForProperty();
  persistState(savedState);
  setDrawerOpen(false);
  render();
}

function syncSpotlightAndHighlights() {
  const p = PROPERTIES[activeIdx];
  const spotEl = document.getElementById("functionSpotlight");
  const titleBtn = document.getElementById("propTitleIconBtn");
  const roleChip = document.getElementById("subRoleChip");

  if (spotEl) {
    spotEl.classList.toggle("open", spotlightOpen);
    spotEl.innerHTML = `
      <div class="spotlight-main">
        <img src="${iconUrl(p.iconKey)}" alt="${escapeHTML(p.role)}" decoding="async" />
        <div class="spotlight-text">
          <strong>${escapeHTML(p.role)} Pipeline:</strong> ${escapeHTML(p.pipeline)}
        </div>
      </div>
      <button type="button" class="zoom-btn ${activeHighlightFns ? "lock-active" : ""}" id="spotlightHighlightBtn">
        ${activeHighlightFns ? "Clear Highlight" : "Highlight Core Tiles"}
      </button>
    `;
  }

  if (titleBtn) titleBtn.classList.toggle("spotlight-active", spotlightOpen || Boolean(activeHighlightFns));
  if (roleChip) roleChip.classList.toggle("active", Boolean(activeHighlightFns));

  tileMap.syncHighlights(activeHighlightFns);
}

function toggleFunctionSpotlight() {
  popElement(document.getElementById("propTitleIconBtn"));
  spotlightOpen = !spotlightOpen;
  const p = PROPERTIES[activeIdx];
  activeHighlightFns = spotlightOpen ? [...p.primaryFns] : null;
  syncSpotlightAndHighlights();
}

function togglePrimaryMapHighlight() {
  const p = PROPERTIES[activeIdx];
  const isSame = Array.isArray(activeHighlightFns)
    && activeHighlightFns.length === p.primaryFns.length
    && p.primaryFns.every((fn) => activeHighlightFns.includes(fn));
  activeHighlightFns = isSame ? null : [...p.primaryFns];
  syncSpotlightAndHighlights();
}

function toggleLegendHighlight(fnKey) {
  if (!fnKey) return;
  const isSame = Array.isArray(activeHighlightFns) && activeHighlightFns.length === 1 && activeHighlightFns[0] === fnKey;
  activeHighlightFns = isSame ? null : [fnKey];
  syncSpotlightAndHighlights();
}

function copyChapterInfo(btn) {
  const p = PROPERTIES[activeIdx];
  popElement(btn.querySelector("img"));
  const txt = `${p.name} (${p.chapterTime}) — ${p.chapterDesc}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  const span = btn.querySelector("span");
  if (span) {
    const old = span.textContent;
    span.textContent = "Copied timestamp!";
    setTimeout(() => { span.textContent = old; }, 1200);
  }
}

/* =========================================================================
 * BATCH RESTOCK CALCULATOR
 * ========================================================================= */
function formatScaledNumber(num) {
  const rounded = Math.round(num * 100) / 100;
  return Number.isInteger(rounded) ? rounded.toLocaleString() : String(rounded);
}

function calculateBatchQty(rawQty, mult) {
  const clean = String(rawQty || "").trim();
  if (!clean || mult === 1) {
    return { display: clean, isNumeric: /\d/.test(clean) };
  }
  const hasDigits = /\d/.test(clean);
  if (!hasDigits) {
    return { display: clean, isNumeric: false };
  }
  const scaled = clean.replace(/\d+(?:\.\d+)?/g, (match) => {
    const val = parseFloat(match);
    return Number.isNaN(val) ? match : formatScaledNumber(val * mult);
  });
  return { display: scaled, isNumeric: true };
}

function renderStockingTable(p) {
  const stockBody = document.getElementById("stockBody");
  if (!stockBody) return;

  const rows = p.stocking.map((s, i) => {
    const checked = Boolean(savedState[`${p.id}_st_${i}`]);
    const calc = calculateBatchQty(s.qty, batchMultiplier);
    const isScaled = batchMultiplier !== 1 && calc.isNumeric;
    const baseHint = isScaled ? `<span class="qty-base-hint">base: ${escapeHTML(s.qty)}</span>` : "";

    return {
      vendor: s.vendor,
      html: `<tr class="${checked ? "done" : ""}">
        <td><input type="checkbox" ${checked ? "checked" : ""} data-chk-prop="${escapeHTML(p.id)}" data-chk-type="st" data-chk-idx="${i}" /></td>
        <td>${escapeHTML(s.name)}<span class="vendor-tag">${escapeHTML(s.vendor)}</span></td>
        <td>
          <span class="qty-badge${isScaled ? " multiplied" : ""}">${escapeHTML(calc.display)}</span>
          ${baseHint}
        </td>
      </tr>`
    };
  });

  if (!groupStockByVendor) {
    stockBody.innerHTML = rows.map((r) => r.html).join("");
    return;
  }

  const grouped = new Map();
  rows.forEach((r) => {
    if (!grouped.has(r.vendor)) grouped.set(r.vendor, []);
    grouped.get(r.vendor).push(r.html);
  });

  const out = [];
  grouped.forEach((groupRows, vendorName) => {
    out.push(`<tr class="vendor-group-row"><td colspan="3">📍 ${escapeHTML(vendorName)} (${groupRows.length})</td></tr>`);
    out.push(...groupRows);
  });
  stockBody.innerHTML = out.join("");
}

function setBatchMultiplier(nextMult) {
  const clamped = Math.min(50, Math.max(0.5, Number.isFinite(nextMult) ? nextMult : 1));
  batchMultiplier = Math.round(clamped * 100) / 100;

  const inputEl = document.getElementById("batchMultInput");
  if (inputEl && Number(inputEl.value) !== batchMultiplier) {
    inputEl.value = String(batchMultiplier);
  }

  document.querySelectorAll(".batch-pill[data-batch-mult]").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.batchMult) === batchMultiplier);
  });

  renderStockingTable(PROPERTIES[activeIdx]);
}

function copyBatchShoppingList(btn) {
  const p = PROPERTIES[activeIdx];
  const header = `${p.name} — Restock Order (${batchMultiplier}× Batch)`;
  const lines = p.stocking.map((s) => {
    const calc = calculateBatchQty(s.qty, batchMultiplier);
    return `• [${s.vendor}] ${s.name}: ${calc.display}`;
  });
  const text = [header, ...lines].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  if (btn) {
    const old = btn.textContent;
    btn.textContent = "Copied!";
    btn.classList.add("active");
    setTimeout(() => {
      btn.textContent = old;
      btn.classList.remove("active");
    }, 1300);
  }
}

/* =========================================================================
 * RENDER PIPELINE
 * ========================================================================= */
function renderNav() {
  const nav = document.getElementById("navContainer");
  if (nav) {
    nav.innerHTML = PROPERTIES.map((p, idx) => {
      const stats = getPropertyProgress(p);
      return `
        <button type="button" class="nav-btn ${idx === activeIdx ? "active" : ""}" data-prop-idx="${idx}">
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

  const quickStrip = document.getElementById("mobileQuickStrip");
  if (quickStrip) {
    quickStrip.innerHTML = PROPERTIES.map((p, idx) => `
      <button type="button" class="quick-pill ${idx === activeIdx ? "active" : ""}" data-prop-idx="${idx}">
        <img src="${iconUrl(p.iconKey)}" alt="" decoding="async" />
        <span>${escapeHTML(p.name)}</span>
      </button>
    `).join("");
    const activePill = quickStrip.querySelector(".quick-pill.active");
    if (activePill) {
      activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }
}

function render() {
  renderNav();
  const p = PROPERTIES[activeIdx];

  document.getElementById("title").textContent = p.name;
  const mobileTitle = document.getElementById("mobileActiveTitle");
  if (mobileTitle) mobileTitle.textContent = p.name;

  const titleIconImg = document.getElementById("propTitleIconImg");
  const mapHeaderIcon = document.getElementById("mapHeaderIcon");
  if (titleIconImg) titleIconImg.src = iconUrl(p.iconKey);
  if (mapHeaderIcon) mapHeaderIcon.src = iconUrl(p.iconKey);

  document.getElementById("subtitle").innerHTML = `
    <button type="button" class="sub-chip" id="copyChapterChip" title="Click to copy video chapter timestamp">
      <img src="${iconUrl("video")}" alt="" decoding="async" />
      <span>${escapeHTML(p.chapterTime)}</span>
    </button>
    <button type="button" class="sub-chip" id="subRoleChip" title="Click to inspect pipeline & highlight core tiles">
      <img src="${iconUrl(p.iconKey)}" alt="" decoding="async" />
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

  document.getElementById("mapTag").textContent = `${p.tileMap.cols}×${p.tileMap.rows} Raw Grid`;
  tileMap.render(p, () => syncSpotlightAndHighlights());

  document.getElementById("filtersContainer").innerHTML = p.filters.map((f) => `
    <div class="filter-item">
      <div class="fname">${escapeHTML(f.name)}</div>
      <div class="fdesc">${escapeHTML(f.desc)}</div>
    </div>
  `).join("");

  document.getElementById("equipBody").innerHTML = p.equipment.map((e, i) => {
    const checked = Boolean(savedState[`${p.id}_eq_${i}`]);
    return `<tr class="${checked ? "done" : ""}">
      <td><input type="checkbox" ${checked ? "checked" : ""} data-chk-prop="${escapeHTML(p.id)}" data-chk-type="eq" data-chk-idx="${i}" /></td>
      <td>${escapeHTML(e.name)}</td>
      <td><span class="qty-badge">${escapeHTML(e.qty)}</span></td>
    </tr>`;
  }).join("");

  renderStockingTable(p);

  document.getElementById("routesContainer").innerHTML = p.routes.map((r) => `
    <div class="route-box">
      <div class="route-header"><span class="role-badge">${escapeHTML(r.role)}</span><strong>${escapeHTML(r.title)}</strong></div>
      <ul class="route-steps">${r.steps.map((st) => `<li>${escapeHTML(st)}</li>`).join("")}</ul>
    </div>
  `).join("");

  document.getElementById("tipsList").innerHTML = p.tips.map((t) => `<li>${escapeHTML(t)}</li>`).join("");

  const notesEl = document.getElementById("userNotes");
  const countEl = document.getElementById("noteCharCount");
  const noteText = savedState[`note_${p.id}`] || "";
  if (notesEl) notesEl.value = noteText;
  if (countEl) countEl.textContent = `${noteText.length} / ${MAX_NOTE_LEN}`;

  updateProgressIndicators();
}

/* =========================================================================
 * GLOBAL DELEGATED EVENT LISTENERS
 * ========================================================================= */
function bindGlobalEvents() {
  document.getElementById("brandIconBtn").addEventListener("click", () => {
    const iconBtn = document.getElementById("brandIconBtn");
    popElement(iconBtn);
    const miniBox = document.getElementById("empireMiniStats");
    if (miniBox) miniBox.classList.toggle("open");
  });
  document.getElementById("brandTitleHeading").addEventListener("click", openEmpireModal);

  document.getElementById("mobileDrawerToggleBtn").addEventListener("click", () => {
    const sidebar = document.getElementById("appSidebar");
    const isOpen = sidebar ? sidebar.classList.contains("drawer-open") : false;
    setDrawerOpen(!isOpen);
  });

  document.getElementById("drawerCloseBtn").addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("drawerBackdrop").addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("mobileEmpireHubBtn").addEventListener("click", openEmpireModal);

  document.getElementById("mobileQuickStrip").addEventListener("click", (e) => {
    const pill = e.target.closest(".quick-pill[data-prop-idx]");
    if (pill) selectProperty(Number(pill.dataset.propIdx));
  });

  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  document.getElementById("resetProgressBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (btn.dataset.armed === "true") {
      clearTimeout(resetConfirmTimer);
      btn.dataset.armed = "false";
      btn.textContent = "Reset Checklists to Defaults";
      const keepTheme = savedState.theme;
      const keepIdx = activeIdx;
      savedState = { theme: keepTheme, activeIdx: keepIdx };
      persistState(savedState);
      render();
      return;
    }
    btn.dataset.armed = "true";
    btn.textContent = "Click Again to Confirm Reset";
    clearTimeout(resetConfirmTimer);
    resetConfirmTimer = setTimeout(() => {
      btn.dataset.armed = "false";
      btn.textContent = "Reset Checklists to Defaults";
    }, 3500);
  });

  document.getElementById("propTitleIconBtn").addEventListener("click", toggleFunctionSpotlight);

  document.getElementById("navContainer").addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-btn[data-prop-idx]");
    if (btn) selectProperty(Number(btn.dataset.propIdx));
  });

  document.getElementById("subtitle").addEventListener("click", (e) => {
    const copyBtn = e.target.closest("#copyChapterChip");
    if (copyBtn) {
      copyChapterInfo(copyBtn);
      return;
    }
    if (e.target.closest("#subRoleChip")) {
      toggleFunctionSpotlight();
    }
  });

  document.getElementById("functionSpotlight").addEventListener("click", (e) => {
    if (e.target.closest("#spotlightHighlightBtn")) {
      togglePrimaryMapHighlight();
    }
  });

  document.getElementById("layoutContainer").addEventListener("click", (e) => {
    const zoomBtn = e.target.closest(".zoom-btn[data-zoom-action]");
    if (zoomBtn) {
      const act = zoomBtn.dataset.zoomAction;
      if (act === "out") tileMap.changeZoom(-0.15);
      else if (act === "in") tileMap.changeZoom(0.15);
      else if (act === "reset") tileMap.resetZoom();
      else if (act === "fit") tileMap.fitZoom();
      return;
    }
    const legBtn = e.target.closest(".legend-btn[data-fn]");
    if (legBtn) {
      toggleLegendHighlight(legBtn.dataset.fn);
      return;
    }
    if (e.target.closest("#clearPinBtn")) {
      tileMap.clearPin();
    }
  });


  document.getElementById("batchCalcBar").addEventListener("click", (e) => {
    const pill = e.target.closest(".batch-pill[data-batch-mult]");
    if (pill) {
      setBatchMultiplier(Number(pill.dataset.batchMult));
      return;
    }
    const vendorBtn = e.target.closest("#groupVendorBtn");
    if (vendorBtn) {
      groupStockByVendor = !groupStockByVendor;
      vendorBtn.classList.toggle("active", groupStockByVendor);
      renderStockingTable(PROPERTIES[activeIdx]);
      return;
    }
    const copyBtn = e.target.closest("#copyStockListBtn");
    if (copyBtn) {
      copyBatchShoppingList(copyBtn);
    }
  });

  document.getElementById("batchMultInput").addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    if (!Number.isNaN(val) && val > 0) {
      setBatchMultiplier(val);
    }
  });

  document.addEventListener("change", (e) => {
    const chk = e.target.closest("input[type='checkbox'][data-chk-prop]");
    if (!chk) return;
    toggleChecklistItem(chk.dataset.chkProp, chk.dataset.chkType, Number(chk.dataset.chkIdx), chk);
  });

  document.getElementById("userNotes").addEventListener("input", (e) => {
    const val = e.target.value.slice(0, MAX_NOTE_LEN);
    const countEl = document.getElementById("noteCharCount");
    const statusTag = document.getElementById("notesStatusTag");
    if (countEl) countEl.textContent = `${val.length} / ${MAX_NOTE_LEN}`;
    if (statusTag) statusTag.textContent = "Saving...";

    clearTimeout(noteSaveTimer);
    noteSaveTimer = setTimeout(() => {
      const propId = PROPERTIES[activeIdx].id;
      savedState[`note_${propId}`] = val;
      persistState(savedState);
      if (statusTag) statusTag.textContent = "Auto-Saved";
    }, 300);
  });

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
      selectProperty(Number(jumpTile.dataset.jumpIdx));
      closeModal("empireModal");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      closeModal("empireModal");
      closeModal("installModal");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) setDrawerOpen(false);
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => tileMap.autoFitForViewport(), 160);
  });
}

/* =========================================================================
 * BOOTSTRAP
 * ========================================================================= */
initPWA();
setupInstallPrompt("installAppBtn", "installBadge", "installModal");
applyTheme(savedState.theme);
bindGlobalEvents();
render();
