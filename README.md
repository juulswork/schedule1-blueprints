# Schedule I Blueprints

Interactive 2D tile blueprints, worker automation routes, storage filter specs, and build checklists for all 7 *Schedule I* properties.

Based on the NerdyVikin 7-property empire progression guide, this app covers every facility in build order from the Motel Room boost lab to Hyland Manor. It is built as a zero-build static Progressive Web App (PWA) using vanilla HTML, CSS, and ES modules with `localStorage` persistence, dark/light theming, and per-property notes.

## Prerequisites & Running Locally

- **Prerequisites:** Any modern browser and a local static file server (required because `index.html` loads ES modules via `<script type="module">`, which browsers block over `file://`).
- **Dependencies & Environment Variables:** None—no build step, package install, or `.env` configuration is required. Note that icon assets load from `https://cdn.jsdelivr.net` (configured in `index.html` CSP and `manifest.json`).

Start a static server from the repository root:

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Main Features & Modules

- **Entry Point & Global Events (`js/main.js`):** Initializes validated state, wires global delegated DOM listeners, handles 300ms debounced note auto-saving, and manages the PWA install prompt / iOS install modal fallback.
- **UI Rendering & Progress (`js/modules/ui.js`):** Renders sidebar navigation, header stats, checklists, worker routes, the 7-property quick-jump modal, Dark (*Emerald*) / Light (*Botanical*) theme switching, and pipeline spotlight highlighting.
- **2D Blueprint Viewport (`js/modules/tileGrid.js`, `css/components.css`):** Binds `Ctrl`/`Cmd`+wheel zoom, mouse-drag panning, touch scrolling, hover previews, and click-to-pin tile inspection (`bindMapInteractions`).
- **Persistence & Sanitization (`js/modules/storage.js`):** Escapes dynamic HTML (`escapeHTML`, `formatTileLabel`), validates `localStorage` data (`s1_nerdyvikin_v11`, migrating legacy `v9`/`v10` keys), and provides a JSON backup export helper (`exportStateBackup`).
- **Property Blueprint Dataset (`js/data/properties.js`):** Static 1-based tile coordinates, wall layouts, storage filter configurations, equipment/supply lists, worker routes, and tips for:
  1. Motel Room (`motel`)
  2. Sweatshop (`sweatshop`)
  3. Storage Unit (`storage`)
  4. Bungalow (`bungalow`)
  5. Warehouse (`warehouse`)
  6. Barn (`barn`)
  7. Hyland Manor (`manor`)
- **Icons & Tile Classifier (`js/data/icons.js`):** Resolves semantic keys to 72×72 OpenMoji PNGs and classifies blueprint tiles for map highlighting (`detectTileFunction`).
- **Styling & PWA Shell (`index.html`, `manifest.json`, `css/`):** Responsive CSS Grid layout (`css/layout.css`), theme CSS variables (`css/themes.css`), tile grid styling (`css/components.css`), and standalone PWA manifest.

## Project Structure

```text
schedule1-blueprints/
├── index.html              # App shell, modals, and CSP/PWA metadata
├── manifest.json           # PWA manifest (icons, theme colors, display mode)
├── css/
│   ├── themes.css          # Dark (Emerald) and Light (Botanical) theme variables
│   ├── layout.css          # Sidebar, main layout, cards, tables, and breakpoints
│   └── components.css      # 2D tile grid viewport, cells, and highlight states
└── js/
    ├── main.js             # App boot, state init, PWA and DOM event listeners
    ├── data/
    │   ├── icons.js        # OpenMoji URL builder and tile function classifier
    │   └── properties.js   # Blueprint data, filters, checklists, and routes
    └── modules/
        ├── storage.js      # HTML escaping, state validation, and localStorage I/O
        ├── tileGrid.js     # Map viewport pan, zoom, hover, and pin bindings
        └── ui.js           # DOM rendering, theme toggle, modals, and progress
```

## Testing & Contributing

### Testing

There is no automated test suite configured in this repository. Verify JavaScript syntax with Node.js (if installed):

```bash
for f in js/main.js js/modules/*.js js/data/*.js; do node --check "$f"; done
```

Then serve the app locally and verify checklist persistence, theme toggling, property switching, and console errors in browser DevTools.

### Contributing

1. Keep the project dependency-free using vanilla HTML, CSS, and ES modules.
2. Escape any dynamic strings inserted into `innerHTML` with `escapeHTML` or `formatTileLabel` from `js/modules/storage.js`.
3. Whitelist any new persisted keys in `validateStateObject` (`js/modules/storage.js`).
4. Check both Dark (*Emerald*) and Light (*Botanical*) themes before submitting a pull request.

## License

No license file is currently included in this repository; all rights remain with the repository owner unless a license is added.
