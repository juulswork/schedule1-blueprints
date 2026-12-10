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
  let activePointerType = "mouse";

  vp.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    activePointerType = e.pointerType;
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
