import { iconUrl, detectTileFunction } from "../data/icons.js";
import { escapeHTML, formatTileLabel } from "./storage.js";

const MAP_PADDING_PX = 72;

/* Pointer drag-to-pan state with rAF batching */
let isDraggingMap = false;
let dragPointerId = null;
let dragStartX = 0;
let dragStartY = 0;
let dragScrollLeft = 0;
let dragScrollTop = 0;
let panRafPending = false;
let nextScrollLeft = 0;
let nextScrollTop = 0;

export function applyRawGridScale(appState, prop) {
  const grid = document.getElementById("activeTileGrid");
  const label = document.getElementById("zoomLevel");
  if (!grid) return;

  const mapCfg = prop.tileMap;
  const scaledCell = Math.max(8, Math.round(mapCfg.cellPx * appState.zoomScale));
  grid.style.setProperty("--cell-px", `${scaledCell}px`);
  grid.style.gridTemplateColumns = `repeat(${mapCfg.cols}, ${scaledCell}px)`;
  grid.style.gridTemplateRows = `repeat(${mapCfg.rows}, ${scaledCell}px)`;
  grid.style.fontSize = `${Math.max(7, Math.round(scaledCell * 0.36))}px`;

  if (label) label.textContent = `${Math.round(appState.zoomScale * 100)}%`;
}

export function centerMapInViewport() {
  const vp = document.getElementById("mapViewport");
  if (!vp) return;
  vp.scrollLeft = Math.max(0, (vp.scrollWidth - vp.clientWidth) / 2);
  vp.scrollTop = Math.max(0, (vp.scrollHeight - vp.clientHeight) / 2);
}

export function changeZoom(appState, prop, delta) {
  appState.zoomScale = Math.min(2.6, Math.max(0.45, Math.round((appState.zoomScale + delta) * 100) / 100));
  applyRawGridScale(appState, prop);
}

export function fitZoom(appState, prop) {
  const vp = document.getElementById("mapViewport");
  const mapCfg = prop.tileMap;
  if (!vp) return;
  const rawW = mapCfg.cols * mapCfg.cellPx + MAP_PADDING_PX * 2;
  const rawH = mapCfg.rows * mapCfg.cellPx + MAP_PADDING_PX * 2;
  const fitX = (vp.clientWidth - 24) / rawW;
  const fitY = (vp.clientHeight - 24) / rawH;
  appState.zoomScale = Math.min(1.5, Math.max(0.45, Math.min(fitX, fitY)));
  applyRawGridScale(appState, prop);
  requestAnimationFrame(centerMapInViewport);
}

export function resetZoom(appState, prop) {
  appState.zoomScale = 1.0;
  applyRawGridScale(appState, prop);
  requestAnimationFrame(centerMapInViewport);
}

export function setInspectorContent(prop, info, dimLabel, fnKey, isPinned) {
  const inspector = document.getElementById("tileInspector");
  if (!inspector) return;
  const safeInfo = escapeHTML(info);
  const safeDim = dimLabel ? `<span class="dim-pill">${escapeHTML(dimLabel)}</span>` : "";
  const pinBtn = isPinned ? `<button type="button" class="pin-badge" id="clearPinBtn">Pinned ✕</button>` : "";
  inspector.innerHTML = `
    <div class="inspector-left">
      <img class="inspector-icon" src="${iconUrl(fnKey || prop.iconKey)}" alt="" decoding="async" />
      ${safeDim}
      <span>${safeInfo}</span>
    </div>
    ${pinBtn}
  `;
}

export function clearPin(appState, prop) {
  if (appState.pinnedCellEl) {
    appState.pinnedCellEl.classList.remove("pinned");
    appState.pinnedCellEl = null;
  }
  setInspectorContent(
    prop,
    "Drag anywhere in the viewport or scroll to move freely • Hover or tap any tile to inspect.",
    "",
    prop.iconKey,
    false
  );
}

export function renderTileMap(prop, zoomScale) {
  const mapCfg = prop.tileMap;
  const { cols, rows, cellPx, walls, specialTiles, items, legend } = mapCfg;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(null));

  walls.forEach(([x, y]) => {
    if (grid[y] && x < cols) {
      grid[y][x] = {
        bg: "#1e293b",
        label: "",
        info: `Wall (${x}, ${y})`,
        dim: "1×1",
        fn: null,
        isWall: true,
        skip: false
      };
    }
  });

  specialTiles.forEach(st => {
    const fnKey = detectTileFunction(st, prop.id);
    const shouldMerge = Boolean(st.label);
    for (let dy = 0; dy < st.h; dy++) {
      for (let dx = 0; dx < st.w; dx++) {
        grid[st.y + dy][st.x + dx] = {
          bg: st.color,
          label: dx === 0 && dy === 0 && st.label ? st.label : "",
          colSpan: dx === 0 && dy === 0 && shouldMerge ? st.w : 1,
          rowSpan: dx === 0 && dy === 0 && shouldMerge ? st.h : 1,
          info: st.info,
          dim: `${st.w}×${st.h}`,
          fn: fnKey,
          isWall: false,
          skip: shouldMerge ? !(dx === 0 && dy === 0) : false
        };
      }
    }
  });

  items.forEach(it => {
    const fnKey = detectTileFunction(it, prop.id);
    for (let dy = 0; dy < it.h; dy++) {
      for (let dx = 0; dx < it.w; dx++) {
        grid[it.y + dy][it.x + dx] = {
          bg: it.color,
          label: dx === 0 && dy === 0 ? it.label : "",
          colSpan: dx === 0 && dy === 0 ? it.w : 1,
          rowSpan: dx === 0 && dy === 0 ? it.h : 1,
          info: it.info,
          dim: `${it.w}×${it.h}`,
          fn: fnKey,
          isWall: false,
          skip: !(dx === 0 && dy === 0)
        };
      }
    }
  });

  const parts = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = grid[y][x];
      if (cell && cell.skip) continue;
      if (!cell) {
        parts.push(`<div class="tile-cell floor-tile" style="background:#ffffff;" data-dim="1×1" data-info="Open Floor Tile (${x}, ${y})"></div>`);
      } else {
        const spanStyle = (cell.colSpan > 1 || cell.rowSpan > 1)
          ? `grid-column: span ${cell.colSpan}; grid-row: span ${cell.rowSpan};`
          : "";
        const lblHtml = cell.label ? `<span class="tile-label">${formatTileLabel(cell.label)}</span>` : "";
        const fnAttr = cell.fn ? ` data-fn="${escapeHTML(cell.fn)}"` : "";
        const wallCls = cell.isWall ? " wall-tile" : "";
        parts.push(
          `<div class="tile-cell${wallCls}" style="background:${escapeHTML(cell.bg)};${spanStyle}"${fnAttr} data-dim="${escapeHTML(cell.dim)}" data-info="${escapeHTML(cell.info)}">${lblHtml}</div>`
        );
      }
    }
  }

  const legendHtml = legend.map(l => `
    <button type="button" class="legend-btn" data-fn="${escapeHTML(l.fn || "")}" title="Click to highlight ${escapeHTML(l.label)} on the raw tile grid">
      <i class="swatch" style="background:${escapeHTML(l.color)};"></i>
      <span>${escapeHTML(l.label)}</span>
    </button>
  `).join("");

  const initialCell = Math.max(8, Math.round(cellPx * zoomScale));

  return `
    <div class="tile-map-wrap">
      <div class="zoom-toolbar">
        <span>Free Pan • Scroll/Drag Anywhere • Click Legend to Filter • Tap Tile to Pin</span>
        <div class="zoom-controls">
          <button type="button" class="zoom-btn" data-zoom-action="out" title="Zoom Out">−</button>
          <span class="zoom-level" id="zoomLevel">${Math.round(zoomScale * 100)}%</span>
          <button type="button" class="zoom-btn" data-zoom-action="in" title="Zoom In">+</button>
          <button type="button" class="zoom-btn" data-zoom-action="reset" title="Native 1:1 Raw Tile Size">100%</button>
          <button type="button" class="zoom-btn" data-zoom-action="fit" title="Fit Entire Grid in View">Fit</button>
        </div>
      </div>
      <div class="map-viewport" id="mapViewport" tabindex="0">
        <div class="raw-grid-stage" style="padding: ${MAP_PADDING_PX}px;">
          <div class="tile-grid" id="activeTileGrid" style="--cell-px:${initialCell}px; grid-template-columns: repeat(${cols}, ${initialCell}px); grid-template-rows: repeat(${rows}, ${initialCell}px); font-size: ${Math.max(7, Math.round(initialCell * 0.36))}px;">
            ${parts.join("")}
          </div>
        </div>
      </div>
      <div class="tile-inspector" id="tileInspector">
        <div class="inspector-left">
          <img class="inspector-icon" src="${iconUrl(prop.iconKey)}" alt="" decoding="async" />
          <span>Drag anywhere in the viewport or scroll to move freely • Hover or tap any tile to inspect.</span>
        </div>
      </div>
      <div class="legend" id="mapLegend">${legendHtml}</div>
    </div>
  `;
}

export function bindMapInteractions(appState, prop, onAfterBind) {
  const vp = document.getElementById("mapViewport");
  const grid = document.getElementById("activeTileGrid");
  if (!vp || !grid) return;

  requestAnimationFrame(centerMapInViewport);

  vp.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      changeZoom(appState, prop, delta);
    }
  }, { passive: false });

  let movedDuringPointer = false;

  vp.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingMap = true;
    movedDuringPointer = false;
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragScrollLeft = vp.scrollLeft;
    dragScrollTop = vp.scrollTop;
    vp.classList.add("dragging");
    try { vp.setPointerCapture(e.pointerId); } catch (_) {}
  });

  vp.addEventListener("pointermove", (e) => {
    if (!isDraggingMap || e.pointerId !== dragPointerId) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedDuringPointer = true;
    nextScrollLeft = dragScrollLeft - dx;
    nextScrollTop = dragScrollTop - dy;
    if (!panRafPending) {
      panRafPending = true;
      requestAnimationFrame(() => {
        vp.scrollLeft = nextScrollLeft;
        vp.scrollTop = nextScrollTop;
        panRafPending = false;
      });
    }
  });

  const endDrag = (e) => {
    if (!isDraggingMap || (e && e.pointerId !== dragPointerId)) return;
    isDraggingMap = false;
    vp.classList.remove("dragging");
    try { vp.releasePointerCapture(dragPointerId); } catch (_) {}
    dragPointerId = null;
  };

  vp.addEventListener("pointerup", endDrag);
  vp.addEventListener("pointercancel", endDrag);

  grid.addEventListener("pointerover", (e) => {
    if (appState.pinnedCellEl || isDraggingMap) return;
    const cell = e.target.closest(".tile-cell:not(.wall-tile)");
    if (!cell) return;
    setInspectorContent(prop, cell.dataset.info, cell.dataset.dim, cell.dataset.fn, false);
  });

  grid.addEventListener("click", (e) => {
    if (movedDuringPointer) return;
    const cell = e.target.closest(".tile-cell:not(.wall-tile)");
    if (!cell) return;
    if (appState.pinnedCellEl === cell) {
      clearPin(appState, prop);
      return;
    }
    if (appState.pinnedCellEl) appState.pinnedCellEl.classList.remove("pinned");
    cell.classList.add("pinned");
    appState.pinnedCellEl = cell;
    setInspectorContent(prop, cell.dataset.info, cell.dataset.dim, cell.dataset.fn, true);
  });

  if (typeof onAfterBind === "function") onAfterBind();
}
