[repository_documentation_readme_md.md](https://github.com/user-attachments/files/36140759/repository_documentation_readme_md.md)
# Schedule 1 Blueprints — Tactical Empire Planner (Modular JS Webapp)

Converted from a single-file HTML page into a modular **ES6 Vanilla JavaScript + Vite** web application.

## Project Structure

```text
schedule-1-blueprints-js/
├── index.html
├── package.json
└── src/# Schedule 1 Blueprints — Tactical Empire Planner

> An interactive, mobile-first CAD floor planner, batch restock calculator, and operational field guide for automating all 7 properties in *Schedule 1* (based on NeRdYViKiN's $30M+ Empire Guide).

![Version](https://img.shields.io/badge/version-2.0.0-22c55e)
![Architecture](https://img.shields.io/badge/architecture-ES6_Modules_%2B_Vite-34d399)
![Deployment](https://img.shields.io/badge/deploy-GitHub_Pages_Ready-0d9488)
![Offline](https://img.shields.io/badge/PWA-Offline_Capable-a3e635)

---

## Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Empire Facilities Covered](#empire-facilities-covered)
4. [Project Architecture](#project-architecture)
5. [Getting Started](#getting-started)
6. [Deployment (GitHub Pages)](#deployment-github-pages)
7. [Security & Performance Design](#security--performance-design)
8. [Customization & Extending Data](#customization--extending-data)

---

## Overview

**Schedule 1 Blueprints** is designed as a second-screen companion for phone, tablet, or desktop while playing *Schedule 1*. Instead of Alt-Tabbing out of the game or scrubbing through long video guides, players can inspect exact tile-by-tile floor plans, verify clipboard storage slot filters, track equipment/supply runs, and scale ingredient orders on the fly.

The application runs with **zero runtime dependencies** using native ES6 modules and works both directly on static hosts (like GitHub Pages) and via Vite for local development or bundled builds.

---

## Key Features

### 1. Interactive 2D Raw Tile Grid Engine
* **True-to-Grid Blueprints:** Every facility renders its exact tile dimensions (`cols × rows`) with `1×1` sub-tile overlays, walls, doors, loading bays, and multi-tile equipment blocks.
* **Touch & Desktop Navigation:** Supports mouse drag-to-pan, scroll-wheel zoom, two-finger pinch-to-zoom on mobile/tablet, and one-tap **Fit** / **100%** viewport framing.
* **Station Inspector & Pinning:** Hover or tap any tile block to view its exact footprint (e.g., `4×2`, `2×4`) and slot filter configuration; tap to pin the readout while placing equipment in-game.
* **Function Highlighting:** Click any legend chip or the facility's core pipeline spotlight button to isolate and pulse specific station types (e.g., Cauldrons, Lab Ovens, Air Pots, Drying Racks) on the grid.

### 2. Batch Restock Calculator
* **Instant Scaling:** Multiply supply run quantities using **`1×`**, **`2×`**, **`3×`**, **`5×`** presets or a custom decimal multiplier (`0.5×` – `50×`).
* **Smart Multi-Value Parsing:** Automatically scales complex quantity strings (such as `"180 each"`, `"160 / 320"`, and `"180 / 180 / 240"`) while preserving the original `base:` quantity underneath for reference.
* **By Vendor Grouping:** Toggle **By Vendor** to group items under supplier headers (*Dan's Hardware*, *Gas Mart*, *Albert*, *Shirley Watts*, *Oscar's Store*, *Salvador*, *Handy Hank's*) during supply runs.
* **One-Tap Clipboard Export:** Copy the scaled, vendor-tagged shopping list directly to your device clipboard.

### 3. Persistent Checklists & Field Notes
* **Auto-Saved State:** Equipment build checklists, stocking checklists, active property selection, theme preference, and per-facility field notes (`2,000`-character limit) persist automatically in `localStorage`.
* **Empire-Wide Progress Tracking:** Track completion percentages per facility in the sidebar and across all 7 properties combined via the Empire Progress drawer.

### 4. Dual Themes & Progressive Web App (PWA)
* **Adaptive Themes:** Switch between **Midnight Emerald** (Dark Mode) and **Botanical Vellum** (Light Mode).
* **Installable Offline App:** Includes a dynamically generated Web App Manifest so you can install it to your iOS or Android Home Screen for full-screen, offline-capable use.

---

## Empire Facilities Covered

| # | Facility | Primary Role | Setup Cost | Staffing |
| :- | :--- | :--- | :--- | :--- |
| **1** | **Motel Room** | +50% Employee Productivity Mix (`Mega Bean → Energy Drink → Banana → Cuke`) | `$10,700` | `0` (Manual Loop) |
| **2** | **Sweatshop** | Automated Granddaddy Purple Farm | `$10,480` | `1` Botanist |
| **3** | **Storage Unit** | Automated Heavenly Shroom Lab (Cold AC) | `$16,000` | `2` Botanists, `1` Handler |
| **4** | **Bungalow** | Automated Crystal Meth Lab (6× Station-to-Oven pairs) | `$22,850` | `3` Chemists, `2` Handlers |
| **5** | **Warehouse** | Automated Heavenly Cocaine Facility (20 Pots / 8 Cauldrons) | `$90,000` | `5` Botanists, `4` Chemists, `3` Handlers |
| **6** | **Barn** | 3-Lane Mixing & Packaging Hub (12× Mixing Mk2) | `$64,700` | `3` Chemists, `5` Handlers, `2` Botanists |
| **7** | **Hyland Manor** | Endgame Twin-Wing Cocaine Empire | `$250k` Property | `5` Botanists, `4` Chemists, `3` Handlers |

---

## Project Architecture

```text
schedule-1-blueprints-js/
├── index.html                  # App shell, semantic layout, modals & CSP meta tags
├── package.json                # Project metadata & Vite scripts
├── vite.config.js              # Relative base path config (base: "./") for static hosting
├── README.md                   # Repository documentation
└── src/
    ├── main.js                 # App state, theme engine, batch calculator, checklists & event delegation
    ├── components/
    │   └── tileMap.js          # TileMapController (grid rendering, rAF pan, pinch-zoom & pin inspector)
    ├── data/
    │   └── properties.js       # Structured blueprint dataset for all 7 facilities
    ├── styles/
    │   └── main.css            # CSS variables, responsive drawer layout, grid styling & batch bar UI
    └── utils/
        ├── icons.js            # OpenMoji CDN icon registry & automatic tile function detector
        ├── pwa.js              # Dynamic blob manifest & beforeinstallprompt handler
        ├── security.js         # HTML escaping & safe <br>-only tile label formatter
        └── storage.js          # Schema-validated localStorage persistence & legacy key migration
```

---

## Getting Started

### Option A: Zero-Build Static Preview (No Node.js Required)
Because `index.html` links directly to `./src/styles/main.css` and loads `./src/main.js` as a native ES module, you can serve the root directory with any static HTTP server:

```bash
# Using Python 3
python3 -m http.server 8080

# Or using PHP
php -S localhost:8080
```
Then open `http://localhost:8080` in your browser.

### Option B: Local Development with Vite
If you have Node.js (`v18+`) installed and want hot-module replacement or a minified production build:

```bash
# Install Vite dev dependency
npm install

# Start local dev server
npm run dev

# Build production bundle into dist/
npm run build
```

---

## Deployment (GitHub Pages)

This repository is pre-configured to deploy **directly from the root branch** on GitHub Pages without requiring a CI/CD build step:

1. Push the repository files (`index.html` and the `src/` directory) to your GitHub repository.
2. Open your repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your main branch (e.g., `main`) and folder **`/ (root)`**, then click **Save**.
5. Wait ~30–60 seconds for GitHub Pages to publish your live URL (`https://<username>.github.io/<repo-name>/`).

> **Note:** All asset paths use relative `./` references so the app resolves cleanly under GitHub Pages repository subpaths.

---

## Security & Performance Design

* **Content Security Policy (CSP):** Restricts script execution to `'self'`, locks object/base URIs, and limits external images strictly to OpenMoji CDN assets (`https://cdn.jsdelivr.net`).
* **XSS Prevention:** All dynamic text rendered into the DOM passes through `escapeHTML()`, and inline event attributes (`onclick`) are completely avoided in favor of scoped event delegation.
* **Validated Persistence:** `loadValidatedState()` validates key patterns (`^[a-z]+_(eq|st)_\d{1,3}$` and `^note_[a-z]+$`), enforces boolean/integer types, and caps field notes at `2,000` characters before hydrating state.
* **60fps Grid Interaction:** Uses a single delegated listener pair on `#activeTileGrid` instead of binding thousands of individual cell listeners, paired with `requestAnimationFrame` throttling for pointer panning.

---

## Customization & Extending Data

To add a new facility or tweak an existing floor plan, edit `src/data/properties.js` and append a new object to the `PROPERTIES` array following this schema:

```javascript
{
  id: "unique_slug",
  name: "8. Custom Facility",
  iconKey: "weed", // Key from src/utils/icons.js
  chapterTime: "00:00 – 05:00",
  chapterDesc: "Facility Subtitle",
  pipeline: "Input → Machine → Output",
  primaryFns: ["pot", "drying"],
  cost: "$15,000",
  staffSummary: "2 Botanists",
  role: "Short Badge Role",
  tileMap: {
    cols: 16,
    rows: 14,
    cellPx: 24,
    legend: [{ color: "#a7f3d0", label: "Air Pot (2×2)", fn: "pot" }],
    walls: [[1, 1], [2, 1]],
    specialTiles: [{ x: 1, y: 3, w: 1, h: 2, color: "#fde047", fn: "door", info: "Entrance" }],
    items: [{ x: 4, y: 4, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Station details" }]
  },
  filters: [{ name: "Storage Name", desc: "Slot filter breakdown" }],
  equipment: [{ name: "Air Pots", qty: "4" }],
  stocking: [{ name: "Fertilizer", vendor: "Dan's Hardware", qty: "80" }],
  routes: [{ role: "BOTANIST 1", title: "Route Title", steps: ["Step 1", "Step 2"] }],
  tips: ["Operational tip"]
}
```
    ├── main.js                 # App bootstrap, state, navigation, checklists, modals & events
    ├── components/
    │   └── tileMap.js          # TileMapController (2D grid renderer, pan, pinch-zoom, pin inspector)
    ├── data/
    │   └── properties.js       # Complete blueprint dataset for all 7 facilities
    ├── styles/
    │   └── main.css            # Deduplicated responsive theme & layout styles
    └── utils/
        ├── icons.js            # OpenMoji icon registry & tile function detector
        ├── pwa.js              # Dynamic PWA manifest & install prompt handling
        ├── security.js         # HTML escaping & safe tile label formatting
        └── storage.js          # Schema-validated localStorage persistence
```

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
