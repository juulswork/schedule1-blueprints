import { iconUrl, detectTileFunction } from "../data/icons.js";
import { escapeHTML, formatTileLabel } from "./storage.js";

const MIN_ZOOM = 0.45;
const MAX_ZOOM = 2.6;

function applyRawGridScale(appState, prop) {
  const grid = document.getElementById("activeTileGrid");
  const label = document.getElementById("zoomLevel");
  if (!grid) return;
  const cellPx = Math.max(8, Math.round(prop.tileMap.cellPx * appState.zoomScale));
  grid.style.setProperty("--cell-px", `${cellPx}px`);
  grid.style.gridTemplateColumns = `repeat(${prop.tileMap.cols}, ${cellPx}px)`;
  grid.style.gridTemplateRows = `repeat(${prop.tileMap.rows}, ${cellPx}px)`;
  grid.style.fontSize = `${Math.max(7, Math.round(cellPx * 0.36))}px`;
  if (label) label.textContent = `${Math.round(appState.zoomScale * 100)}%`;
}

function centerMapInViewport() {
  const viewport = document.getElementById("mapViewport");
  if (!viewport) return;
  viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
  viewport.scrollTop = Math.max(0, (viewport.scrollHeight - viewport.clientHeight) / 2);
}

export function changeZoom(appState, prop, delta) {
  appState.zoomScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round((appState.zoomScale + delta) * 100) / 100));
  applyRawGridScale(appState, prop);
}

export function resetZoom(appState, prop) {
  appState.zoomScale = 1;
  applyRawGridScale(appState, prop);
  requestAnimationFrame(centerMapInViewport);
}

export function fitZoom(appState, prop) {
  const viewport = document.getElementById("mapViewport");
  if (!viewport) return;
  const { cols, rows, cellPx } = prop.tileMap;
  const fitX = (viewport.clientWidth - 24) / (cols * cellPx + 36);
  const fitY = (viewport.clientHeight - 24) / (rows * cellPx + 36);
  appState.zoomScale = Math.min(1.5, Math.max(MIN_ZOOM, Math.min(fitX, fitY)));
  applyRawGridScale(appState, prop);
  requestAnimationFrame(centerMapInViewport);
}

function setInspectorContent(prop, info, dimLabel = "", fnKey = null, isPinned = false) {
  const inspector = document.getElementById("tileInspector");
  if (!inspector) return;
  const dim = dimLabel ? `<span class="dim-pill">${escapeHTML(dimLabel)}</span>` : "";
  const pin = isPinned ? '<button type="button" class="pin-badge" id="clearPinBtn">Pinned ✕</button>' : "";
  inspector.innerHTML = `<div class="inspector-left"><img class="inspector-icon" src="${iconUrl(fnKey || prop.iconKey)}" alt="" decoding="async" />${dim}<span>${escapeHTML(info)}</span></div>${pin}`;
}

export function clearPin(appState, prop) {
  appState.pinnedCellEl?.classList.remove("pinned");
  appState.pinnedCellEl = null;
  setInspectorContent(prop, "Drag to pan • Hover or tap any raw tile block to inspect its dimensions and slot filters.", "", prop.iconKey);
}

export function renderTileMap(prop, zoomScale) {
  const { cols, rows, cellPx, walls = [], specialTiles = [], items = [], legend = [] } = prop.tileMap;
  const cells = Array.from({ length: rows }, () => Array(cols).fill(null));
  const place = (x, y, value) => {
    if (Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < cols && y >= 0 && y < rows) cells[y][x] = value;
  };

  walls.forEach(([x, y]) => place(x, y, { bg: "#1e293b", info: `Wall (${x}, ${y})`, dim: "1×1", wall: true }));

  const placeSpan = (tile, isSpecial = false) => {
    const fn = detectTileFunction(tile, prop.id);
    const hasLabel = Boolean(tile.label);
    for (let dy = 0; dy < tile.h; dy++) {
      for (let dx = 0; dx < tile.w; dx++) {
        const origin = dx === 0 && dy === 0;
        place(tile.x + dx, tile.y + dy, {
          bg: tile.color || "#94a3b8",
          label: origin ? tile.label : "",
          colSpan: origin && hasLabel ? tile.w : 1,
          rowSpan: origin && hasLabel ? tile.h : 1,
          skip: (isSpecial && hasLabel) ? !origin : (!isSpecial && !origin),
          info: tile.info || tile.label || "Tile",
          dim: `${tile.w}×${tile.h}`,
          fn
        });
      }
    }
  };
  specialTiles.forEach(tile => placeSpan(tile, true));
  items.forEach(tile => placeSpan(tile));

  const parts = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = cells[y][x];
      if (cell?.skip) continue;
      if (!cell) {
        parts.push(`<div class="tile-cell floor-tile" style="background:#f1f5f9;" data-dim="1×1" data-info="Open Floor Tile (${x}, ${y})"></div>`);
        continue;
      }
      const span = (cell.colSpan > 1 || cell.rowSpan > 1)
        ? `grid-column:span ${cell.colSpan};grid-row:span ${cell.rowSpan};`
        : "";
      const label = cell.label ? `<span class="tile-label">${formatTileLabel(cell.label)}</span>` : "";
      const fn = cell.fn ? ` data-fn="${escapeHTML(cell.fn)}"` : "";
      parts.push(`<div class="tile-cell${cell.wall ? " wall-tile" : ""}" style="background:${escapeHTML(cell.bg)};${span}"${fn} data-dim="${escapeHTML(cell.dim)}" data-info="${escapeHTML(cell.info)}">${label}</div>`);
    }
  }

  const initialCell = Math.max(8, Math.round(cellPx * zoomScale));
  const legendHtml = legend.map(item => `<button type="button" class="legend-btn" data-fn="${escapeHTML(item.fn || "")}" title="Click to highlight ${escapeHTML(item.label)} on the raw tile grid"><i class="swatch" style="background:${escapeHTML(item.color)};"></i><span>${escapeHTML(item.label)}</span></button>`).join("");

  return `<div class="tile-map-wrap">
    <div class="zoom-toolbar"><span>Drag to Pan • Click Legend to Filter • Tap Tile to Pin</span><div class="zoom-controls">
      <button type="button" class="zoom-btn" data-zoom-action="out" title="Zoom Out">−</button>
      <span class="zoom-level" id="zoomLevel">${Math.round(zoomScale * 100)}%</span>
      <button type="button" class="zoom-btn" data-zoom-action="in" title="Zoom In">+</button>
      <button type="button" class="zoom-btn" data-zoom-action="reset" title="Native 1:1 Raw Tile Size">100%</button>
      <button type="button" class="zoom-btn" data-zoom-action="fit" title="Fit Entire Grid in View">Fit</button>
    </div></div>
    <div class="map-viewport" id="mapViewport"><div class="raw-grid-stage"><div class="tile-grid" id="activeTileGrid" style="--cell-px:${initialCell}px;grid-template-columns:repeat(${cols},${initialCell}px);grid-template-rows:repeat(${rows},${initialCell}px);font-size:${Math.max(7, Math.round(initialCell * 0.36))}px;">${parts.join("")}</div></div></div>
    <div class="tile-inspector" id="tileInspector"><div class="inspector-left"><img class="inspector-icon" src="${iconUrl(prop.iconKey)}" alt="" decoding="async"/><span>Drag to pan • Hover or tap any raw tile block to inspect its dimensions and slot filters.</span></div></div>
    <div class="legend" id="mapLegend">${legendHtml}</div>
  </div>`;
}

export function bindMapInteractions(appState, prop, onAfterBind) {
  const viewport = document.getElementById("mapViewport");
  const grid = document.getElementById("activeTileGrid");
  if (!viewport || !grid) return;
  requestAnimationFrame(centerMapInViewport);

  let dragging = false;
  let moved = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let scrollLeft = 0;
  let scrollTop = 0;

  viewport.addEventListener("wheel", event => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    changeZoom(appState, prop, event.deltaY < 0 ? 0.12 : -0.12);
  }, { passive: false });

  viewport.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch" || (event.pointerType === "mouse" && event.button !== 0)) return;
    dragging = true;
    moved = false;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    scrollLeft = viewport.scrollLeft;
    scrollTop = viewport.scrollTop;
    viewport.classList.add("dragging");
  });

  const onMove = event => {
    if (!dragging || event.pointerId !== pointerId) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
    viewport.scrollLeft = scrollLeft - dx;
    viewport.scrollTop = scrollTop - dy;
  };
  const endDrag = event => {
    if (!dragging || (event && event.pointerId !== pointerId)) return;
    dragging = false;
    viewport.classList.remove("dragging");
    pointerId = null;
  };
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  grid.addEventListener("pointerover", event => {
    if (appState.pinnedCellEl || dragging) return;
    const cell = event.target.closest(".tile-cell:not(.wall-tile)");
    if (cell) setInspectorContent(prop, cell.dataset.info, cell.dataset.dim, cell.dataset.fn);
  });
  grid.addEventListener("click", event => {
    if (moved) return;
    const cell = event.target.closest(".tile-cell:not(.wall-tile)");
    if (!cell) return;
    if (appState.pinnedCellEl === cell) {
      clearPin(appState, prop);
      return;
    }
    appState.pinnedCellEl?.classList.remove("pinned");
    cell.classList.add("pinned");
    appState.pinnedCellEl = cell;
    setInspectorContent(prop, cell.dataset.info, cell.dataset.dim, cell.dataset.fn, true);
  });

  if (typeof onAfterBind === "function") onAfterBind();
}
