import { escapeHTML, formatTileLabel } from "../utils/security.js";
import { iconUrl, detectTileFunction } from "../utils/icons.js";

export class TileMapController {
  constructor(containerEl) {
    this.containerEl = containerEl;
    this.currentProp = null;
    this.zoomScale = 1.0;
    this.pinnedCellEl = null;

    // Pointer pan & pinch-zoom state
    this.isDraggingMap = false;
    this.dragPointerId = null;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.dragScrollLeft = 0;
    this.dragScrollTop = 0;
    this.panRafPending = false;
    this.nextScrollLeft = 0;
    this.nextScrollTop = 0;
    this.activePointers = new Map();
    this.pinchStartDist = 0;
    this.pinchStartZoom = 1.0;
  }

  resetForProperty() {
    this.zoomScale = 1.0;
    this.pinnedCellEl = null;
  }

  render(prop, onAfterMount) {
    this.currentProp = prop;
    this.containerEl.innerHTML = this.#buildMarkup(prop);
    this.#bindInteractions();
    if (typeof onAfterMount === "function") onAfterMount();
    this.autoFitForViewport();
  }

  applyScale() {
    const grid = document.getElementById("activeTileGrid");
    const label = document.getElementById("zoomLevel");
    if (!grid || !this.currentProp) return;

    const mapCfg = this.currentProp.tileMap;
    const scaledCell = Math.max(8, Math.round(mapCfg.cellPx * this.zoomScale));
    grid.style.setProperty("--cell-px", `${scaledCell}px`);
    grid.style.gridTemplateColumns = `repeat(${mapCfg.cols}, ${scaledCell}px)`;
    grid.style.gridTemplateRows = `repeat(${mapCfg.rows}, ${scaledCell}px)`;
    grid.style.fontSize = `${Math.max(7, Math.round(scaledCell * 0.36))}px`;

    if (label) label.textContent = `${Math.round(this.zoomScale * 100)}%`;
  }

  changeZoom(delta) {
    this.zoomScale = Math.min(2.4, Math.max(0.45, Math.round((this.zoomScale + delta) * 100) / 100));
    this.applyScale();
  }

  resetZoom() {
    this.zoomScale = 1.0;
    this.applyScale();
  }

  fitZoom() {
    const vp = document.getElementById("mapViewport");
    if (!vp || !this.currentProp) return;
    const mapCfg = this.currentProp.tileMap;
    const rawW = mapCfg.cols * mapCfg.cellPx + 36;
    const rawH = mapCfg.rows * mapCfg.cellPx + 36;
    const fitX = (vp.clientWidth - 8) / rawW;
    const fitY = (vp.clientHeight - 8) / rawH;
    this.zoomScale = Math.min(1.4, Math.max(0.45, Math.min(fitX, fitY)));
    this.applyScale();
  }

  autoFitForViewport() {
    if (window.innerWidth < 900) {
      requestAnimationFrame(() => this.fitZoom());
    }
  }

  clearPin() {
    if (this.pinnedCellEl) {
      this.pinnedCellEl.classList.remove("pinned");
      this.pinnedCellEl = null;
    }
    if (!this.currentProp) return;
    this.setInspectorContent(
      "Drag to pan • Hover or tap any raw tile block to inspect its dimensions and slot filters.",
      "",
      this.currentProp.iconKey,
      false
    );
  }

  setInspectorContent(info, dimLabel, fnKey, isPinned) {
    const inspector = document.getElementById("tileInspector");
    if (!inspector || !this.currentProp) return;
    const safeInfo = escapeHTML(info);
    const safeDim = dimLabel ? `<span class="dim-pill">${escapeHTML(dimLabel)}</span>` : "";
    const pinBtn = isPinned ? `<button type="button" class="pin-badge" id="clearPinBtn">Pinned ✕</button>` : "";
    inspector.innerHTML = `
      <div class="inspector-left">
        <img class="inspector-icon" src="${iconUrl(fnKey || this.currentProp.iconKey)}" alt="" decoding="async" />
        ${safeDim}
        <span>${safeInfo}</span>
      </div>
      ${pinBtn}
    `;
  }

  syncHighlights(activeHighlightFns) {
    const grid = document.getElementById("activeTileGrid");
    if (grid) {
      const hasHl = Array.isArray(activeHighlightFns) && activeHighlightFns.length > 0;
      grid.classList.toggle("has-highlight", hasHl);
      const cells = grid.getElementsByClassName("tile-cell");
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const fn = cell.dataset.fn;
        cell.classList.toggle("highlighted", hasHl && Boolean(fn) && activeHighlightFns.includes(fn));
      }
    }

    document.querySelectorAll(".legend-btn").forEach((btn) => {
      const fn = btn.dataset.fn;
      btn.classList.toggle(
        "active",
        Array.isArray(activeHighlightFns) && Boolean(fn) && activeHighlightFns.includes(fn)
      );
    });
  }

  #buildMarkup(prop) {
    const mapCfg = prop.tileMap;
    const { cols, rows, cellPx, walls, specialTiles, items, legend } = mapCfg;
    const exterior = mapCfg.exterior || [];
    const grid = Array.from({ length: rows }, () => Array(cols).fill(null));

    exterior.forEach(([x, y]) => {
      if (grid[y] && x < cols) {
        grid[y][x] = {
          bg: "#cbd5e1", label: "", info: `Exterior Framing (${x}, ${y})`, dim: "1×1",
          fn: null, isWall: false, isExterior: true, isItem: false, vertical: false, skip: false
        };
      }
    });

    walls.forEach(([x, y]) => {
      if (grid[y] && x < cols) {
        grid[y][x] = {
          bg: "#1e293b", label: "", info: `Wall (${x}, ${y})`, dim: "1×1",
          fn: null, isWall: true, isExterior: false, isItem: false, vertical: false, skip: false
        };
      }
    });

    specialTiles.forEach((st) => {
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
            isExterior: false,
            isItem: false,
            vertical: Boolean(st.vertical),
            skip: shouldMerge ? !(dx === 0 && dy === 0) : false
          };
        }
      }
    });

    items.forEach((it) => {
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
            isExterior: false,
            isItem: true,
            vertical: Boolean(it.vertical),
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
          parts.push(`<div class="tile-cell floor-tile" style="background:#f1f5f9;" data-dim="1×1" data-info="Open Floor Tile (${x}, ${y})"></div>`);
        } else {
          const spanStyle = (cell.colSpan > 1 || cell.rowSpan > 1)
            ? `grid-column: span ${cell.colSpan}; grid-row: span ${cell.rowSpan};`
            : "";
          const vertCls = cell.vertical ? " vertical-text" : "";
          const lblHtml = cell.label ? `<span class="tile-label${vertCls}">${formatTileLabel(cell.label)}</span>` : "";
          const fnAttr = cell.fn ? ` data-fn="${escapeHTML(cell.fn)}"` : "";
          const wallCls = cell.isWall ? " wall-tile" : "";
          const extCls = cell.isExterior ? " exterior-tile" : "";
          const itemCls = cell.isItem ? " item-block" : "";
          parts.push(
            `<div class="tile-cell${wallCls}${extCls}${itemCls}" style="background:${escapeHTML(cell.bg)};${spanStyle}"${fnAttr} data-dim="${escapeHTML(cell.dim)}" data-info="${escapeHTML(cell.info)}">${lblHtml}</div>`
          );
        }
      }
    }

    const legendHtml = legend.map((l) => `
      <button type="button" class="legend-btn" data-fn="${escapeHTML(l.fn || "")}" title="Click to highlight ${escapeHTML(l.label)} on the raw tile grid">
        <i class="swatch" style="background:${escapeHTML(l.color)};"></i>
        <span>${escapeHTML(l.label)}</span>
      </button>
    `).join("");

    const initialCell = Math.max(8, Math.round(cellPx * this.zoomScale));

    return `
      <div class="tile-map-wrap">
        <div class="zoom-toolbar">
          <span>Drag to Pan • Click Legend to Filter • Tap Tile to Pin</span>
          <div class="zoom-controls">
            <button type="button" class="zoom-btn" data-zoom-action="out" title="Zoom Out">−</button>
            <span class="zoom-level" id="zoomLevel">${Math.round(this.zoomScale * 100)}%</span>
            <button type="button" class="zoom-btn" data-zoom-action="in" title="Zoom In">+</button>
            <button type="button" class="zoom-btn" data-zoom-action="reset" title="Native 1:1 Raw Tile Size">100%</button>
            <button type="button" class="zoom-btn" data-zoom-action="fit" title="Fit Entire Grid in View">Fit</button>
          </div>
        </div>
        <div class="map-viewport" id="mapViewport">
          <div class="raw-grid-stage">
            <div class="tile-grid" id="activeTileGrid" style="--cell-px:${initialCell}px; grid-template-columns: repeat(${cols}, ${initialCell}px); grid-template-rows: repeat(${rows}, ${initialCell}px); font-size: ${Math.max(7, Math.round(initialCell * 0.36))}px;">
              ${parts.join("")}
            </div>
          </div>
        </div>
        <div class="tile-inspector" id="tileInspector">
          <div class="inspector-left">
            <img class="inspector-icon" src="${iconUrl(prop.iconKey)}" alt="" decoding="async" />
            <span>Drag to pan • Hover or tap any raw tile block to inspect its dimensions and slot filters.</span>
          </div>
        </div>
        <div class="legend" id="mapLegend">${legendHtml}</div>
      </div>
    `;
  }

  #bindInteractions() {
    const vp = document.getElementById("mapViewport");
    const grid = document.getElementById("activeTileGrid");
    if (!vp || !grid) return;

    this.activePointers.clear();
    this.pinchStartDist = 0;

    vp.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.changeZoom(e.deltaY < 0 ? 0.12 : -0.12);
    }, { passive: false });

    let movedDuringPointer = false;

    const getPinchDistance = () => {
      const pts = Array.from(this.activePointers.values());
      if (pts.length < 2) return 0;
      return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    };

    vp.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { vp.setPointerCapture(e.pointerId); } catch (_) {}

      if (this.activePointers.size === 2) {
        this.isDraggingMap = false;
        movedDuringPointer = true;
        vp.classList.remove("dragging");
        this.pinchStartDist = getPinchDistance();
        this.pinchStartZoom = this.zoomScale;
        return;
      }

      this.isDraggingMap = true;
      movedDuringPointer = false;
      this.dragPointerId = e.pointerId;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      this.dragScrollLeft = vp.scrollLeft;
      this.dragScrollTop = vp.scrollTop;
      vp.classList.add("dragging");
    });

    vp.addEventListener("pointermove", (e) => {
      if (this.activePointers.has(e.pointerId)) {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (this.activePointers.size === 2 && this.pinchStartDist > 0) {
        const curDist = getPinchDistance();
        if (curDist > 0) {
          const ratio = curDist / this.pinchStartDist;
          this.zoomScale = Math.min(2.4, Math.max(0.45, Math.round(this.pinchStartZoom * ratio * 100) / 100));
          this.applyScale();
        }
        return;
      }

      if (!this.isDraggingMap || e.pointerId !== this.dragPointerId) return;
      const dx = e.clientX - this.dragStartX;
      const dy = e.clientY - this.dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedDuringPointer = true;
      this.nextScrollLeft = this.dragScrollLeft - dx;
      this.nextScrollTop = this.dragScrollTop - dy;

      if (!this.panRafPending) {
        this.panRafPending = true;
        requestAnimationFrame(() => {
          vp.scrollLeft = this.nextScrollLeft;
          vp.scrollTop = this.nextScrollTop;
          this.panRafPending = false;
        });
      }
    });

    const endDrag = (e) => {
      if (e && this.activePointers.has(e.pointerId)) {
        this.activePointers.delete(e.pointerId);
      }
      if (this.activePointers.size < 2) {
        this.pinchStartDist = 0;
      }
      if (e && e.pointerId === this.dragPointerId) {
        this.isDraggingMap = false;
        vp.classList.remove("dragging");
        this.dragPointerId = null;
      }
      try { if (e) vp.releasePointerCapture(e.pointerId); } catch (_) {}
    };

    vp.addEventListener("pointerup", endDrag);
    vp.addEventListener("pointercancel", endDrag);

    grid.addEventListener("pointerover", (e) => {
      if (this.pinnedCellEl || this.isDraggingMap) return;
      const cell = e.target.closest(".tile-cell:not(.wall-tile):not(.exterior-tile)");
      if (!cell) return;
      this.setInspectorContent(cell.dataset.info, cell.dataset.dim, cell.dataset.fn, false);
    });

    grid.addEventListener("click", (e) => {
      if (movedDuringPointer) return;
      const cell = e.target.closest(".tile-cell:not(.wall-tile):not(.exterior-tile)");
      if (!cell) return;
      if (this.pinnedCellEl === cell) {
        this.clearPin();
        return;
      }
      if (this.pinnedCellEl) this.pinnedCellEl.classList.remove("pinned");
      cell.classList.add("pinned");
      this.pinnedCellEl = cell;
      this.setInspectorContent(cell.dataset.info, cell.dataset.dim, cell.dataset.fn, true);
    });
  }
}
