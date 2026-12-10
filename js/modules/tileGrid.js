/** Interactive 2D blueprint viewport controller: binds wheel-zoom, drag-pan, touch-scroll, and tile pin/hover inspection. */

/**
 * Attaches zoom, mouse-drag pan, touch-scroll, hover-preview, and click-to-pin listeners to the active map.
 * @param {Object} appState - Shared application state (reads/updates `pinnedCellEl`).
 * @param {Object} prop - Active property definition passed to zoom and inspector handlers.
 * @param {Function} [onAfterBind] - Optional callback invoked once listeners are attached (e.g. to sync highlights).
 * @returns {void}
 */
export function bindMapInteractions(appState, prop, onAfterBind) {
  const vp = document.getElementById("mapViewport");
  const grid = document.getElementById("activeTileGrid");
  if (!vp || !grid) return;

  // Defer centering one frame so layout and scroll dimensions are settled.
  requestAnimationFrame(centerMapInViewport);

  // Only intercept Ctrl/Cmd+wheel for map zoom (requires passive: false); plain wheel scrolls naturally.
  vp.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      changeZoom(appState, prop, delta);
    }
  }, { passive: false });

  let movedDuringPointer = false;
  let activePointerType = "mouse";

  vp.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    activePointerType = e.pointerType;
    // Let native browser touch-scrolling handle panning on touchscreens.
    if (e.pointerType === "touch") return;

    isDraggingMap = true;
    movedDuringPointer = false;
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragScrollLeft = vp.scrollLeft;
    dragScrollTop = vp.scrollTop;
    vp.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDraggingMap || e.pointerId !== dragPointerId) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) movedDuringPointer = true;
    nextScrollLeft = dragScrollLeft - dx;
    nextScrollTop = dragScrollTop - dy;
    // Batch scroll updates to animation frames to avoid layout thrashing during fast drags.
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
    dragPointerId = null;
  };

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  // Track single-finger touch movement with the same 6px threshold so pans don't trigger tile clicks.
  let touchStartX = 0;
  let touchStartY = 0;
  vp.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    movedDuringPointer = false;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  vp.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) movedDuringPointer = true;
  }, { passive: true });

  grid.addEventListener("pointerover", (e) => {
    // Freeze inspector preview while a tile is pinned, dragging, or using touch.
    if (appState.pinnedCellEl || isDraggingMap || activePointerType === "touch") return;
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
