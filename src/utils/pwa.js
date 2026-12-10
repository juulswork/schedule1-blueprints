import { APP_ICON_PNG_URL } from "./icons.js";

export function initPWA() {
  try {
    const baseUrl = window.location.origin + window.location.pathname;
    const scopeUrl = baseUrl.replace(/[^/]*$/, "");
    const manifest = {
      name: "Schedule 1 Blueprints",
      short_name: "S1 Blueprints",
      description: "Raw tile grid floor plans, storage filters, equipment checklists, and worker routes for Schedule 1.",
      start_url: baseUrl,
      scope: scopeUrl || "/",
      display: "standalone",
      orientation: "any",
      background_color: "#06120b",
      theme_color: "#22c55e",
      icons: [
        {
          src: APP_ICON_PNG_URL,
          sizes: "618x618",
          type: "image/png",
          purpose: "any maskable"
        }
      ]
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
    const manifestEl = document.getElementById("appManifest");
    if (manifestEl) manifestEl.href = URL.createObjectURL(blob);
  } catch (err) {
    console.warn("PWA setup skipped:", err);
  }
}

export function setupInstallPrompt(installBtnId, installBadgeId, installModalId) {
  let deferredInstallPrompt = null;

  if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
    const btn = document.getElementById(installBtnId);
    if (btn) btn.style.display = "none";
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const badge = document.getElementById(installBadgeId);
    if (badge) badge.textContent = "Install Now";
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    const btn = document.getElementById(installBtnId);
    if (btn) btn.style.display = "none";
  });

  const btn = document.getElementById(installBtnId);
  if (btn) {
    btn.addEventListener("click", () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(() => {
          deferredInstallPrompt = null;
        });
        return;
      }
      const modal = document.getElementById(installModalId);
      if (modal) modal.classList.add("open");
    });
  }
}
