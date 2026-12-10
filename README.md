# Schedule 1 Blueprints — Tactical Empire Planner (Modular JS Webapp)

Converted from a single-file HTML page into a modular **ES6 Vanilla JavaScript + Vite** web application.

## Project Structure

```text
schedule-1-blueprints-js/
├── index.html
├── package.json
└── src/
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
