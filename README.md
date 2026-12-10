schedule-1-blueprints/
├── index.html              # Main app shell & HTML structure
├── manifest.json           # PWA configuration (icons, theme colors, app name)
├── css/
│   ├── themes.css          # Dark (Emerald) & Light (Botanical) CSS variables
│   ├── layout.css          # App grid, sidebar, main content & responsive breakpoints
│   └── components.css      # 2D CAD tile grid, cards, tables, modals & checklists
└── js/
    ├── main.js             # Entry point, central appState & global event listeners
    ├── data/
    │   ├── icons.js        # OpenMoji URL builder & tile function classifier
    │   └── properties.js   # Blueprint coordinates, filters & routes for all 7 properties
    └── modules/
        ├── storage.js      # HTML sanitization, localStorage validation & JSON backup
        ├── tileGrid.js     # 2D CAD grid generator, zoom/fit math, pan & pin inspector
        └── ui.js           # Theme switcher, progress bars, checklists, modals & spotlight
