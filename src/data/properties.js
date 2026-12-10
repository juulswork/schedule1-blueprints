export const PROPERTIES = [
  {
    id: "motel",
    name: "1. Motel Room",
    iconKey: "boost",
    chapterTime: "01:35 – 07:30",
    chapterDesc: "Base of Operations (50% Employee Productivity Mix)",
    pipeline: "OG Kush + Mega Bean → Energy Drink → Banana → Cuke = +50% Worker Boost Baggies",
    primaryFns: ["pot", "sprinkler", "mixer", "press"],
    cost: "$10,700",
    staffSummary: "0 Staff (Manual Loop)",
    role: "Employee Boost Mix",
    tileMap: {
      cols: 16,
      rows: 14,
      cellPx: 26,
      legend: [
        { color: "#a7f3d0", label: "Air Pot Setup (2×2)", fn: "pot" },
        { color: "#7dd3fc", label: "Big Sprinkler (2×2)", fn: "sprinkler" },
        { color: "#93c5fd", label: "Mixing Station Mk2 (4×2)", fn: "mixer" },
        { color: "#fed7aa", label: "Brick Press (2×2)", fn: "press" },
        { color: "#9ca3af", label: "Storage Closets", fn: "storage" },
        { color: "#fde047", label: "Entrance Door", fn: "door" },
        { color: "#38bdf8", label: "AC Unit / Vent (3×1)", fn: "ac" }
      ],
      exterior: [
        ...Array.from({ length: 16 }, (_, x) => [x, 0]),
        ...Array.from({ length: 16 }, (_, x) => [x, 13]),
        ...Array.from({ length: 12 }, (_, y) => [0, 1 + y]),
        ...Array.from({ length: 12 }, (_, y) => [15, 1 + y]),
        ...[9, 10, 11, 12].flatMap(y => [10, 11, 12, 13, 14].map(x => [x, y]))
      ],
      walls: [
        ...Array.from({ length: 14 }, (_, i) => [1 + i, 1]),
        [1, 2],
        ...Array.from({ length: 8 }, (_, i) => [1, 5 + i]),
        [2, 11],
        ...Array.from({ length: 8 }, (_, i) => [2 + i, 12]),
        ...Array.from({ length: 4 }, (_, i) => [9, 8 + i]),
        ...Array.from({ length: 7 }, (_, i) => [14, 2 + i]),
        [13, 8]
      ],
      specialTiles: [
        { x: 1, y: 3, w: 1, h: 2, color: "#fde047", fn: "door", info: "Entrance Doorway (1×2) — mount 3 wall shelves directly above this door." },
        { x: 2, y: 3, w: 2, h: 3, color: "#fde047", fn: "door", info: "Entrance Door Clearance (2×3) — keep unobstructed for entry." },
        { x: 10, y: 8, w: 3, h: 1, color: "#38bdf8", fn: "ac", info: "AC Unit / Window Vent (3×1) — positioned directly below the Air Pot Setup block; mount 1 wall shelf above." }
      ],
      items: [
        { x: 2, y: 2, w: 4, h: 1, color: "#9ca3af", label: "Storage", info: "Top-Left Large Storage Closet (4×1) — stores OG Kush seeds, Extra Long Life Soil, Fertilizer, or finished baggies." },
        { x: 6, y: 2, w: 2, h: 1, color: "#d1d5db", label: "Storage", info: "Top-Center Small Storage Closet (2×1) — stores extra supplies and Employee Mix baggies." },
        { x: 8, y: 2, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #1 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 10, y: 2, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #2 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 12, y: 2, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #3 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 8, y: 4, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #4 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 10, y: 4, w: 2, h: 2, color: "#7dd3fc", label: "Big<br>Sprinkler", info: "Big Sprinkler (2×2) — waters all 8 surrounding Air Pots simultaneously; swap out for AC Unit after watering." },
        { x: 12, y: 4, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #5 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 8, y: 6, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #6 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 10, y: 6, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #7 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 12, y: 6, w: 2, h: 2, color: "#a7f3d0", label: "Air Pot<br>Setup", info: "Air Pot Setup #8 (2×2) — Air Pot + Full-Spectrum Light + Suspension Rack above." },
        { x: 2, y: 6, w: 1, h: 4, color: "#9ca3af", label: "Storage", vertical: true, info: "Far-Left Vertical Storage Closet (1×4) — sits along the left wall with 1 open floor tile below at (2, 10)." },
        { x: 3, y: 6, w: 2, h: 2, color: "#fed7aa", label: "Brick<br>Press", info: "Brick Press / Packing Station Mk2 (2×2) — use Packing Station Mk2 for Employee Mix baggies, or Brick Press for extra income." },
        { x: 3, y: 8, w: 2, h: 4, color: "#9ca3af", label: "Storage", vertical: true, info: "Inner-Left Vertical Huge Storage Closet (2×4) — elevated mixing ingredients closet (jump & crouch on Brick Press / Packing Station to reach)." },
        { x: 5, y: 8, w: 4, h: 2, color: "#93c5fd", label: "Mixing Station<br>Mk2", info: "Mixing Station Mk2 (4×2) — mix in exact order: 1. Mega Bean → 2. Energy Drink → 3. Banana → 4. Cuke." },
        { x: 5, y: 10, w: 4, h: 2, color: "#9ca3af", label: "Storage", info: "Bottom Huge Storage Closet (4×2) — positioned directly behind Mixing Station Mk2." }
      ]
    },
    filters: [
      { name: "Inner-Left Vertical Huge Storage (2×4)", desc: "Holds mixing ingredients (Mega Bean, Energy Drink, Banana, Cuke). Jump & crouch on top of the Brick Press / Packing Station to reach it." },
      { name: "Bottom Huge (4×2), Far-Left (1×4) & Top Closets (4×1 + 2×1)", desc: "Store OG Kush seeds, Extra Long Life Soil, Fertilizer, Baggies, and finished +50% Employee Boost Mix baggies." },
      { name: "9 Wall-Mounted Shelves & AC Unit / Vent (3×1)", desc: "3 shelves above entrance door, 3 along left wall, 2 on remaining wall, 1 above the bottom-right 3×1 AC Unit / Vent." }
    ],
    equipment: [
      { name: "Air Pots", qty: "8" },
      { name: "Full-Spectrum Lights", qty: "8" },
      { name: "Suspension Racks", qty: "8" },
      { name: "Wall-Mounted Shelves", qty: "9" },
      { name: "Huge Storage Closets", qty: "2" },
      { name: "Large Storage Closets", qty: "2" },
      { name: "Small Storage Closet", qty: "1" },
      { name: "Packing Station Mk2 (or Brick Press)", qty: "1" },
      { name: "Mixing Station Mk2", qty: "1" },
      { name: "AC Unit", qty: "1" },
      { name: "Big Sprinkler", qty: "1" }
    ],
    stocking: [
      { name: "Extra Long Life Soil", vendor: "Dan's Hardware", qty: "120" },
      { name: "Fertilizer", vendor: "Dan's Hardware", qty: "120" },
      { name: "OG Kush Seeds", vendor: "Albert", qty: "120" },
      { name: "Mega Bean", vendor: "Gas Mart", qty: "120" },
      { name: "Energy Drink", vendor: "Gas Mart", qty: "120" },
      { name: "Banana", vendor: "Gas Mart", qty: "120" },
      { name: "Cuke ('Cook')", vendor: "Gas Mart", qty: "120" },
      { name: "Baggies", vendor: "Hardware Store", qty: "As needed" }
    ],
    routes: [
      {
        role: "STEP 1: GROW LOOP",
        title: "Manual Cultivation",
        steps: [
          "Fill 8 Air Pots with Extra Long Life Soil, plant OG Kush seeds, add Fertilizer.",
          "Hit Big Sprinkler in center → clear trash → swap Big Sprinkler for AC Unit → grow & harvest."
        ]
      },
      {
        role: "STEP 2: EXACT MIX ORDER",
        title: "Focused + Energized + Athletic (+50% Productivity)",
        steps: [
          "Load OG Kush into Mixing Station Mk2 and mix in this EXACT order: 1. Mega Bean → 2. Energy Drink → 3. Banana → 4. Cuke.",
          "Pack into Baggies at Packing Station Mk2."
        ]
      },
      {
        role: "STEP 3: DISTRIBUTION",
        title: "Empire-Wide Worker Fuel",
        steps: [
          "Supply every employee with 20 baggies (lasts ~4 to 5 in-game days)."
        ]
      }
    ],
    tips: [
      "Do NOT skip the Motel—every other property runs on this +50% productivity mix (lasts 9–12 hours per dose).",
      "Ingredient order matters: Mega Bean → Energy Drink → Banana → Cuke. Do not swap ingredients.",
      "Jump and crouch on top of the Packing Station Mk2 to reach the elevated mixing-ingredient Huge Closet."
    ]
  },
  {
    id: "sweatshop",
    name: "2. Sweatshop",
    iconKey: "weed",
    chapterTime: "07:32 – 10:36",
    chapterDesc: "Automated Granddaddy Purple Farm",
    pipeline: "3 Air Pots (GDP Seeds) → Supplies A → 5 Drying Racks (Heavenly) → Mass Storage → Haul to Barn",
    primaryFns: ["pot", "drying"],
    cost: "$10,480",
    staffSummary: "1 Botanist",
    role: "GDP Weed Supply",
    tileMap: {
      cols: 16,
      rows: 22,
      cellPx: 22,
      legend: [
        { color: "#a7f3d0", label: "Air Pot Setup (2×2)", fn: "pot" },
        { color: "#f8fafc", label: "Drying Rack (2×3)", fn: "drying" },
        { color: "#e0f2fe", label: "AC Unit (2×2)", fn: "ac" },
        { color: "#9ca3af", label: "Huge Storage Closet", fn: "storage" },
        { color: "#94a3b8", label: "Locker (1×3)", fn: "locker" },
        { color: "#fde047", label: "Entrance Door", fn: "door" }
      ],
      walls: [
        ...Array.from({ length: 14 }, (_, i) => [1 + i, 1]),
        ...Array.from({ length: 11 }, (_, i) => [1, 2 + i]),
        ...Array.from({ length: 6 }, (_, i) => [2 + i, 12]),
        ...Array.from({ length: 8 }, (_, i) => [7, 13 + i]),
        ...Array.from({ length: 7 }, (_, i) => [8 + i, 20]),
        ...Array.from({ length: 16 }, (_, i) => [14, 4 + i])
      ],
      specialTiles: [
        { x: 12, y: 2, w: 3, h: 2, color: "#fde047", fn: "door", info: "Sweatshop Entrance Doorway — keep clear for entry and van loading." },
        { x: 12, y: 4, w: 2, h: 1, color: "#fde047", fn: "door", info: "Entrance Clearance Tile." },
        { x: 12, y: 12, w: 2, h: 2, color: "#38bdf8", fn: "window", info: "Sweatshop Window — sits directly below Mass Storage Huge Closet." }
      ],
      items: [
        { x: 2, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Drying Rack #1 (2×3) — Heavenly Quality threshold 20 → Destination: Mass Storage." },
        { x: 4, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Drying Rack #2 (2×3) — Heavenly Quality threshold 20 → Destination: Mass Storage." },
        { x: 6, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Drying Rack #3 (2×3) — Heavenly Quality threshold 20 → Destination: Mass Storage." },
        { x: 8, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Drying Rack #4 (2×3) — Heavenly Quality threshold 20 → Destination: Mass Storage." },
        { x: 2, y: 5, w: 2, h: 2, color: "#e0f2fe", label: "AC<br>Unit", info: "AC Unit #1 (2×2) — climate control for drying & storage zone." },
        { x: 6, y: 5, w: 2, h: 2, color: "#e0f2fe", label: "AC<br>Unit", info: "AC Unit #2 (2×2) — climate control for drying & storage zone." },
        { x: 8, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Drying Rack #5 (2×3) — Heavenly Quality threshold 20 → Destination: Mass Storage." },
        { x: 13, y: 5, w: 1, h: 3, color: "#94a3b8", label: "Lock", info: "Botanist Locker (1×3) — flush against right wall below entrance; give 20 baggies of Employee Mix first." },
        { x: 12, y: 8, w: 2, h: 4, color: "#9ca3af", label: "Mass<br>Stg", info: "Huge Storage Closet #3: 'Mass Storage' (2×4) — No filter; collects finished Heavenly dried buds for transport." },
        { x: 2, y: 8, w: 2, h: 4, color: "#9ca3af", label: "Sup<br>A", info: "Huge Storage Closet #1: 'Supplies A' (2×4) — 4 slots GDP Bud | 4 slots Extra Long Life Soil | 12 slots GDP Seeds." },
        { x: 4, y: 10, w: 4, h: 2, color: "#9ca3af", label: "Supplies B", info: "Huge Storage Closet #2: 'Supplies B' (4×2) — Filtered for Extra Long Life Soil + Granddaddy Purple Seeds only." },
        { x: 10, y: 16, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #1 (2×2) + Full-Spectrum Light + Suspension Rack → Seed: GDP, Destination: Supplies A." },
        { x: 8, y: 18, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #2 (2×2) + Full-Spectrum Light + Suspension Rack → Seed: GDP, Destination: Supplies A." },
        { x: 10, y: 18, w: 2, h: 2, color: "#e0f2fe", label: "AC<br>Unit", info: "AC Unit #3 (2×2) — centered between the 3 Air Pots in the grow alcove." },
        { x: 12, y: 18, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #3 (2×2) + Full-Spectrum Light + Suspension Rack → Seed: GDP, Destination: Supplies A." }
      ]
    },
    filters: [
      { name: "Supplies A (Huge Closet 1 — Left Vertical 2×4)", desc: "4 slots Granddaddy Purple Bud | 4 slots Extra Long Life Soil | 12 slots Granddaddy Purple Seeds." },
      { name: "Supplies B (Huge Closet 2 — Left Horizontal 4×2)", desc: "Filtered for Extra Long Life Soil + Granddaddy Purple Seeds only." },
      { name: "Mass Storage (Huge Closet 3 — Right Wall 2×4)", desc: "No filter — collects finished Heavenly dried buds for transport to Barn." }
    ],
    equipment: [
      { name: "Air Pots", qty: "3" },
      { name: "Full-Spectrum Lights", qty: "3" },
      { name: "Suspension Racks", qty: "3" },
      { name: "AC Units", qty: "3" },
      { name: "Drying Racks", qty: "5" },
      { name: "Huge Storage Closets", qty: "3" },
      { name: "Locker", qty: "1" }
    ],
    stocking: [
      { name: "Granddaddy Purple Seeds (Order 120 twice)", vendor: "Albert", qty: "240" },
      { name: "Extra Long Life Soil", vendor: "Dan's Hardware", qty: "80" }
    ],
    routes: [
      {
        role: "EQUIPMENT CONFIG",
        title: "Pots & Drying Racks",
        steps: [
          "All 3 Air Pots: Seed = Granddaddy Purple Seed → Destination = Supplies A (allows Botanist to redistribute harvested buds to drying racks).",
          "All 5 Drying Racks: Quality Threshold = Heavenly (20) → Destination = Mass Storage."
        ]
      },
      {
        role: "BOTANIST 1",
        title: "Full Solo Loop",
        steps: [
          "Give 20 baggies of Employee Mix first → Assign Locker → Assign Supplies A.",
          "Shift-select all 3 Air Pots + all 5 Drying Racks."
        ]
      }
    ],
    tips: [
      "No mixing happens at the Sweatshop—collect dried buds from Mass Storage and transport them to the Barn.",
      "Albert only carries 120 seeds at a time, so schedule two meetups to get the full 240 seeds.",
      "Routing Air Pots back into Supplies A is what triggers the Botanist to load the Drying Racks."
    ]
  },
  {
    id: "storage",
    name: "3. Storage Unit",
    iconKey: "shroom",
    chapterTime: "10:37 – 15:30",
    chapterDesc: "Automated Heavenly Shroom Lab",
    pipeline: "Spore Spawn Station + 5 Mushroom Beds (COLD AC!) → 10 Drying Racks → Finished Storage → Barn",
    primaryFns: ["shroom", "spawn", "coldAc"],
    cost: "$16,000",
    staffSummary: "2 Botanists, 1 Handler",
    role: "Heavenly Shrooms",
    tileMap: {
      cols: 14,
      rows: 29,
      cellPx: 21,
      legend: [
        { color: "#cbd5e1", label: "Mushroom Bed (2×2)", fn: "shroom" },
        { color: "#93c5fd", label: "Spore Spawn Station (4×2)", fn: "spawn" },
        { color: "#e0f2fe", label: "Cold AC Unit (2×2)", fn: "coldAc" },
        { color: "#f8fafc", label: "Drying Rack (2×3)", fn: "drying" },
        { color: "#9ca3af", label: "Storage Closets", fn: "storage" },
        { color: "#94a3b8", label: "Lockers", fn: "locker" },
        { color: "#fde047", label: "Loading Bay", fn: "loadingBay" }
      ],
      walls: [
        ...Array.from({ length: 12 }, (_, i) => [1 + i, 1]),
        ...Array.from({ length: 20 }, (_, i) => [1, 2 + i]),
        ...Array.from({ length: 13 }, (_, i) => [12, 2 + i]),
        ...Array.from({ length: 7 }, (_, i) => [11, 14 + i]),
        ...Array.from({ length: 6 }, (_, i) => [2 + i, 21]),
        [7, 20], [10, 20], [11, 20], [10, 21]
      ],
      specialTiles: [
        { x: 8, y: 20, w: 2, h: 2, color: "#fde047", fn: "door", info: "Shutter Entrance Doorway (2×2) — directly aligned with the Loading Bay outside." },
        { x: 10, y: 19, w: 1, h: 1, color: "#38bdf8", fn: "window", info: "Wall Vent / Window Tile right below Finished Storage." },
        { x: 3, y: 23, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Loading<br>Bay", info: "Loading Bay (3×5) — Handler 1 unloads Spore Syringes, Grain Bags, and Mushroom Substrate from here." }
      ],
      items: [
        { x: 2, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Left Drying Rack #1 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 2, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Left Drying Rack #2 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 2, y: 8, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Left Drying Rack #3 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 4, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Left Drying Rack #4 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 4, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Left Drying Rack #5 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 6, y: 2, w: 2, h: 2, color: "#e0f2fe", label: "Cold<br>AC", info: "AC Unit #1 (2×2) — SET TO COLD! Keeps the shroom drying & spawn zone chilled." },
        { x: 6, y: 4, w: 2, h: 4, color: "#9ca3af", label: "Spawn<br>Sup", fn: "storage", info: "Huge Storage Closet #2: 'Spawn Supplies' (2×4) — Top row: Spore Syringe | Bottom row: Grain Bag." },
        { x: 6, y: 8, w: 2, h: 2, color: "#e0f2fe", label: "Cold<br>AC", info: "AC Unit #2 (2×2) — SET TO COLD! Placed directly behind the Spore Spawn Station." },
        { x: 8, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Right Drying Rack #1 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 8, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Right Drying Rack #2 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 10, y: 2, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Right Drying Rack #3 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 10, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Right Drying Rack #4 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 10, y: 8, w: 2, h: 3, color: "#f8fafc", label: "Drying<br>Rack", info: "Right Drying Rack #5 (2×3) — Heavenly Quality threshold 20 → Destination: Finished Storage." },
        { x: 2, y: 11, w: 2, h: 4, color: "#9ca3af", label: "Sup<br>Closet", info: "Huge Storage Closet #1: 'Supplies Closet' (2×4) — 8 Mushroom Substrate | 8 Shroom Spawn | 4 Shrooms. Leave 1-tile gap below for Botanists." },
        { x: 6, y: 11, w: 4, h: 2, color: "#93c5fd", label: "Spore Spawn<br>Station", info: "Spore Spawn Station (4×2) — Outputs Shroom Spawn → Supplies Closet. Assign to Botanist 2 FIRST before beds/racks!" },
        { x: 10, y: 11, w: 1, h: 3, color: "#94a3b8", label: "Lck", info: "Botanist 2 Locker (1×3) — keep 1-tile access gap below." },
        { x: 11, y: 11, w: 1, h: 3, color: "#94a3b8", label: "Lck", info: "Handler Locker (1×3) — placed flush against the upper-right wall." },
        { x: 10, y: 15, w: 1, h: 4, color: "#9ca3af", label: "Fin", info: "Large Storage Closet: 'Finished Storage' (1×4) — collects Heavenly dried shrooms for transport to Barn." },
        { x: 2, y: 16, w: 2, h: 2, color: "#cbd5e1", label: "Shroom<br>Bed", info: "Mushroom Bed #1 (2×2) — Select Shroom Spawn → Destination: Supplies Closet." },
        { x: 4, y: 16, w: 2, h: 2, color: "#cbd5e1", label: "Shroom<br>Bed", info: "Mushroom Bed #2 (2×2) — Select Shroom Spawn → Destination: Supplies Closet." },
        { x: 6, y: 16, w: 2, h: 2, color: "#cbd5e1", label: "Shroom<br>Bed", info: "Mushroom Bed #3 (2×2) — Select Shroom Spawn → Destination: Supplies Closet." },
        { x: 2, y: 18, w: 2, h: 2, color: "#cbd5e1", label: "Shroom<br>Bed", info: "Mushroom Bed #4 (2×2) — Select Shroom Spawn → Destination: Supplies Closet." },
        { x: 4, y: 18, w: 2, h: 2, color: "#e0f2fe", label: "Cold<br>AC", info: "AC Unit #3 (2×2) — CRITICAL: Set to COLD, not hot, or shrooms stop growing!" },
        { x: 6, y: 18, w: 2, h: 2, color: "#cbd5e1", label: "Shroom<br>Bed", info: "Mushroom Bed #5 (2×2) — Select Shroom Spawn → Destination: Supplies Closet." },
        { x: 2, y: 20, w: 3, h: 1, color: "#94a3b8", label: "Locker", info: "Botanist 1 Locker (3×1) — placed horizontally along the front shutter wall." },
        { x: 5, y: 20, w: 2, h: 1, color: "#d1d5db", label: "Over", info: "Small Storage Closet: 'Overflow Storage' (2×1) — no filter needed; optional overflow from Finished Storage." }
      ]
    },
    filters: [
      { name: "Supplies Closet (Huge Closet 1 — Left 2×4)", desc: "8 slots Mushroom Substrate | 8 slots Shroom Spawn | 4 slots Shrooms (for drying rack redistribution)." },
      { name: "Spawn Supplies (Huge Closet 2 — Center 2×4)", desc: "Top row = Spore Syringe | Bottom row = Grain Bag." },
      { name: "Finished Storage (Large Closet — Right 1×4)", desc: "No filter — collects Heavenly dried shrooms for transport to Barn." },
      { name: "Overflow Storage (Small Closet — Front 2×1)", desc: "No filter — optional overflow storage routed from Finished Storage." }
    ],
    equipment: [
      { name: "Mushroom Beds", qty: "5" },
      { name: "Drying Racks", qty: "10" },
      { name: "AC Units (SET TO COLD!)", qty: "3" },
      { name: "Lockers", qty: "3" },
      { name: "Huge Storage Closets", qty: "2" },
      { name: "Large Storage Closet", qty: "1" },
      { name: "Small Storage Closet", qty: "1" },
      { name: "Spore Spawn Station", qty: "1" }
    ],
    stocking: [
      { name: "Spore Syringe", vendor: "Delivery App", qty: "80" },
      { name: "Grain Bag", vendor: "Delivery App", qty: "80" },
      { name: "Mushroom Substrate (order after 1st lands)", vendor: "Delivery App", qty: "80" }
    ],
    routes: [
      {
        role: "EQUIPMENT CONFIG",
        title: "Spawn, Beds & Racks",
        steps: [
          "Spore Spawn Station → Destination = Supplies Closet.",
          "5 Mushroom Beds → Select Shroom Spawn → Destination = Supplies Closet.",
          "All 10 Drying Racks → Quality Threshold = Heavenly (20) → Destination = Finished Storage."
        ]
      },
      {
        role: "BOTANIST 1",
        title: "Left Wing Grow & Dry",
        steps: [
          "Give 20 baggies of Employee Mix → Assign front Locker → Supplies Closet → 3 Mushroom Beds + 5 Drying Racks."
        ]
      },
      {
        role: "BOTANIST 2",
        title: "Spawn Station + Right Wing (Order Matters!)",
        steps: [
          "Give 20 baggies of Employee Mix → Assign Locker → Supplies Closet → Assign Spore Spawn Station FIRST, then 2 Mushroom Beds + 5 Drying Racks."
        ]
      },
      {
        role: "HANDLER 1",
        title: "Loading Bay & Spawn Supply",
        steps: [
          "Assign Locker → Route 1: Loading Bay → Spawn Supplies.",
          "Route 2: Loading Bay → Supplies Closet.",
          "Route 3: Spawn Supplies → Spore Spawn Station.",
          "Route 4 (Optional): Finished Storage → Small Closet (Overflow)."
        ]
      }
    ],
    tips: [
      "CRITICAL: Set all 3 AC units to COLD, not hot, or shrooms stop growing.",
      "Botanist 2 MUST be assigned to the Spore Spawn Station BEFORE the mushroom beds and drying racks.",
      "Leave the 1-tile corridor between the Supplies Closet and Mushroom Beds, and the 1-tile gap behind the Spawn Station, so Botanists move freely."
    ]
  },
  {
    id: "bungalow",
    name: "4. Bungalow",
    iconKey: "meth",
    chapterTime: "15:31 – 22:55",
    chapterDesc: "Automated Crystal Meth Lab",
    pipeline: "High-Quality Pseudo + Phosphorus + Acid → 6 Chemistry Stations → 6 Paired Lab Ovens → Dry Storage A/B",
    primaryFns: ["chem", "oven"],
    cost: "$22,850",
    staffSummary: "3 Chemists, 2 Handlers",
    role: "Crystal Meth Lab",
    tileMap: {
      cols: 28,
      rows: 27,
      cellPx: 20,
      legend: [
        { color: "#93c5fd", label: "Chemistry Station (4×2)", fn: "chem" },
        { color: "#fca5a5", label: "Lab Oven (4×2)", fn: "oven" },
        { color: "#9ca3af", label: "Huge Storage Closet", fn: "storage" },
        { color: "#94a3b8", label: "Lockers (5)", fn: "locker" },
        { color: "#fde047", label: "Loading Bay", fn: "loadingBay" }
      ],
      walls: [
        ...Array.from({ length: 13 }, (_, i) => [1 + i, 1]),
        ...Array.from({ length: 24 }, (_, i) => [1, 2 + i]),
        ...Array.from({ length: 10 }, (_, i) => [13, 2 + i]),
        ...Array.from({ length: 5 }, (_, i) => [2 + i, 12]),
        ...Array.from({ length: 4 }, (_, i) => [9 + i, 12]),
        [13, 12], [14, 12], [15, 12],
        ...Array.from({ length: 9 }, (_, i) => [18 + i, 12]),
        ...Array.from({ length: 13 }, (_, i) => [26, 13 + i]),
        ...Array.from({ length: 18 }, (_, i) => [2 + i, 25]),
        ...Array.from({ length: 4 }, (_, i) => [22 + i, 25])
      ],
      specialTiles: [
        { x: 19, y: 5, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Loading<br>Bay", info: "Bungalow Loading Bay (3×5) — Handlers 1 & 2 unload High-Quality Pseudo, Phosphorus, and Acid from here." },
        { x: 7, y: 11, w: 2, h: 4, color: "#fde047", fn: "door", info: "Interior Doorway (2×4) — connects the 5-Locker Bedroom to the Main Lab." },
        { x: 16, y: 12, w: 2, h: 3, color: "#fde047", fn: "door", info: "Main Exterior Entrance Doorway (2×3) — aligned with the Loading Bay outside." },
        { x: 20, y: 25, w: 2, h: 1, color: "#fde047", fn: "door", info: "Rear Doorway (2×1)." },
        { x: 2, y: 20, w: 2, h: 3, color: "#38bdf8", info: "Bungalow Bathroom / Counter Zone (2×3 vertical arm)." },
        { x: 2, y: 23, w: 8, h: 2, color: "#38bdf8", info: "Bungalow Counter / Fixture Zone (8×2 bottom arm)." }
      ],
      items: [
        { x: 2, y: 8, w: 3, h: 1, color: "#94a3b8", label: "Locker", info: "Locker #1 (Chemist 1) — Give 20 baggies of Employee Mix first." },
        { x: 2, y: 9, w: 3, h: 1, color: "#94a3b8", label: "Locker", info: "Locker #2 (Chemist 2) — Give 20 baggies of Employee Mix first." },
        { x: 2, y: 10, w: 3, h: 1, color: "#94a3b8", label: "Locker", info: "Locker #3 (Chemist 3) — Give 20 baggies of Employee Mix first." },
        { x: 2, y: 11, w: 3, h: 1, color: "#94a3b8", label: "Locker", info: "Locker #4 (Handler 1) — Give 20 baggies of Employee Mix first." },
        { x: 2, y: 12, w: 3, h: 1, color: "#94a3b8", label: "Locker", info: "Locker #5 (Handler 2) — Give 20 baggies of Employee Mix first." },
        { x: 2, y: 13, w: 4, h: 2, color: "#9ca3af", label: "Storage", info: "Huge Storage Closet #1: 'Storage' (4×2) — No filter; holds bulk incoming Pseudo, Phosphorus, and Acid." },
        { x: 2, y: 15, w: 2, h: 4, color: "#9ca3af", label: "Sup<br>2×4", info: "Huge Storage Closet #2: 'Supplies' (2×4) — 6 High-Quality Pseudo | 6 Phosphorus | 6 Acid | 2 All Three Types." },
        { x: 10, y: 13, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #1 (4×2) — Paired 1-to-1 with Chemistry Station; outputs cooked crystal to Dry Storage A." },
        { x: 18, y: 13, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #2 (4×2) — Paired 1-to-1 with Chemistry Station; outputs cooked crystal to Dry Storage A." },
        { x: 22, y: 13, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #3 (4×2) — Paired 1-to-1 with Chemistry Station; outputs cooked crystal to Dry Storage A." },
        { x: 10, y: 17, w: 4, h: 2, color: "#93c5fd", label: "Chemistry<br>Station", info: "Chemistry Station #1 (4×2) — Pseudo → Phosphorus → Acid → Outputs to opposite Lab Oven." },
        { x: 10, y: 19, w: 4, h: 2, color: "#93c5fd", label: "Chemistry<br>Station", info: "Chemistry Station #2 (4×2) — Pseudo → Phosphorus → Acid → Outputs to opposite Lab Oven." },
        { x: 14, y: 17, w: 2, h: 4, color: "#9ca3af", label: "Dry<br>A", info: "Huge Storage Closet #3: 'Dry Storage A' (2×4) — Receives cooked crystal from all 6 Lab Ovens." },
        { x: 18, y: 17, w: 4, h: 2, color: "#93c5fd", label: "Chemistry<br>Station", info: "Chemistry Station #3 (4×2) — Pseudo → Phosphorus → Acid → Outputs to opposite Lab Oven." },
        { x: 18, y: 19, w: 4, h: 2, color: "#93c5fd", label: "Chemistry<br>Station", info: "Chemistry Station #4 (4×2) — Pseudo → Phosphorus → Acid → Outputs to opposite Lab Oven." },
        { x: 22, y: 17, w: 4, h: 2, color: "#93c5fd", label: "Chemistry<br>Station", info: "Chemistry Station #5 (4×2) — Pseudo → Phosphorus → Acid → Outputs to opposite Lab Oven." },
        { x: 22, y: 19, w: 4, h: 2, color: "#93c5fd", label: "Chemistry<br>Station", info: "Chemistry Station #6 (4×2) — Pseudo → Phosphorus → Acid → Outputs to opposite Lab Oven." },
        { x: 10, y: 23, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #4 (4×2) — Paired 1-to-1 with Chemistry Station; outputs cooked crystal to Dry Storage A." },
        { x: 14, y: 23, w: 4, h: 2, color: "#9ca3af", label: "Dry Storage B", info: "Huge Storage Closet #4: 'Dry Storage B' (4×2) — Overflow crystal storage fed from Dry Storage A by Handler 2." },
        { x: 18, y: 23, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #5 (4×2) — Paired 1-to-1 with Chemistry Station; outputs cooked crystal to Dry Storage A." },
        { x: 22, y: 23, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #6 (4×2) — Paired 1-to-1 with Chemistry Station; outputs cooked crystal to Dry Storage A." }
      ]
    },
    filters: [
      { name: "Storage (Main Left 4×2)", desc: "No filter — holds bulk incoming Pseudo, Phosphorus, and Acid." },
      { name: "Supplies (Left Vertical 2×4)", desc: "6 slots High-Quality Pseudo | 6 slots Phosphorus | 6 slots Acid | 2 slots All Three Types." },
      { name: "Dry Storage A (Center Vertical 2×4)", desc: "No filter — receives cooked crystal from all 6 Lab Ovens." },
      { name: "Dry Storage B (Bottom Center 4×2)", desc: "No filter — overflow storage fed from Dry Storage A." }
    ],
    equipment: [
      { name: "Chemistry Stations", qty: "6" },
      { name: "Lab Ovens", qty: "6" },
      { name: "Huge Storage Closets", qty: "4" },
      { name: "Lockers", qty: "5" }
    ],
    stocking: [
      { name: "High-Quality Pseudo", vendor: "Shirley Watts", qty: "160" },
      { name: "Phosphorus", vendor: "Shirley Watts", qty: "80" },
      { name: "Acid", vendor: "Shirley Watts", qty: "80" }
    ],
    routes: [
      {
        role: "EQUIPMENT CONFIG",
        title: "1-to-1 Station to Oven Pairing",
        steps: [
          "All 6 Chemistry Stations: Set ingredient filter order to High-Quality Pseudo → Phosphorus → Acid, select recipe, point destination to opposite Lab Oven.",
          "All 6 Lab Ovens: Destination = Dry Storage A."
        ]
      },
      {
        role: "CHEMISTS 1, 2 & 3",
        title: "2 Stations + 2 Ovens Each",
        steps: [
          "Each Chemist: Locker → 2 Chemistry Stations on their side FIRST → 2 opposite Lab Ovens."
        ]
      },
      {
        role: "HANDLERS 1 & 2",
        title: "Bay Unload + Stations + Overflow",
        steps: [
          "Handler 1: Bay → Storage | Storage → Supplies | Supplies → Stations 1–3.",
          "Handler 2: Bay → Storage | Supplies → Stations 4–6 | Dry Storage A → Dry Storage B."
        ]
      }
    ],
    tips: [
      "Do NOT miss Handler 2's final route (Dry Storage A → Dry Storage B)—it prevents crystal storage bottlenecks.",
      "Use the 1-click reorder button at Shirley Watts until the Storage closet is packed completely full.",
      "Assign each Chemist to their 2 Chemistry Stations BEFORE assigning the paired Lab Ovens."
    ]
  },
  {
    id: "warehouse",
    name: "5. Warehouse",
    iconKey: "cocaine",
    chapterTime: "22:56 – 32:55",
    chapterDesc: "Automated Heavenly Cocaine Facility",
    pipeline: "20 Coca Pots → 20 Drying Racks → GAS + LEAF → 8 Cauldrons → 8 Lab Ovens → Storage A & B",
    primaryFns: ["cauldron", "oven", "pot"],
    cost: "$90,000",
    staffSummary: "5 Botanists, 4 Chemists, 3 Handlers",
    role: "Heavenly Cocaine",
    tileMap: {
      cols: 48,
      rows: 30,
      cellPx: 19,
      legend: [
        { color: "#f9a8d4", label: "Cauldron (8)", fn: "cauldron" },
        { color: "#fca5a5", label: "Lab Oven (8)", fn: "oven" },
        { color: "#a7f3d0", label: "Moisture Pot (20)", fn: "pot" },
        { color: "#f8fafc", label: "Drying Rack (20)", fn: "drying" },
        { color: "#e0f2fe", label: "AC Unit", fn: "ac" },
        { color: "#9ca3af", label: "Storage Closets (7)", fn: "storage" },
        { color: "#94a3b8", label: "Lockers (12)", fn: "locker" },
        { color: "#fde047", label: "Loading Bays", fn: "loadingBay" }
      ],
      walls: [
        ...Array.from({ length: 42 }, (_, i) => [5 + i, 1]),
        ...Array.from({ length: 8 }, (_, i) => [5, 2 + i]),
        ...Array.from({ length: 9 }, (_, i) => [5, 20 + i]),
        ...Array.from({ length: 27 }, (_, i) => [46, 2 + i]),
        ...Array.from({ length: 34 }, (_, i) => [6 + i, 28]),
        ...Array.from({ length: 4 }, (_, i) => [42 + i, 28])
      ],
      specialTiles: [
        { x: 1, y: 2, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 1", info: "Upper Loading Bay (3×5) — Unloads deliveries for Warehouse." },
        { x: 1, y: 24, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 2", info: "Lower Loading Bay (3×5) — Unloads deliveries for Warehouse." },
        { x: 5, y: 10, w: 1, h: 10, color: "#fde047", fn: "door", info: "Warehouse Main Shutter Entrance (10 tiles wide)." },
        { x: 40, y: 28, w: 2, h: 1, color: "#fde047", fn: "door", info: "Warehouse Side Doorway (2 tiles wide)." },
        { x: 9, y: 2, w: 7, h: 3, color: "#f87171", info: "Upper Catwalk / Stair Clearance Zone (7×3) — keep clear for upstairs AC access." },
        { x: 9, y: 25, w: 7, h: 3, color: "#f87171", info: "Lower Catwalk / Stair Clearance Zone (7×3) — keep clear for worker pathing." },
        { x: 31, y: 12, w: 3, h: 7, color: "#f87171", info: "Center-Right Stair / Catwalk Access Zone (3×7)." },
        { x: 34, y: 10, w: 1, h: 10, color: "#38bdf8", info: "Upstairs Catwalk Railing Line (1×10) — 5 additional AC units sit upstairs along the catwalk & side rooms." },
        { x: 20, y: 5, w: 1, h: 1, color: "#92400e", info: "Support Pillar" },
        { x: 36, y: 5, w: 1, h: 1, color: "#92400e", info: "Support Pillar" },
        { x: 20, y: 24, w: 1, h: 1, color: "#92400e", info: "Support Pillar" },
        { x: 36, y: 24, w: 1, h: 1, color: "#92400e", info: "Support Pillar" }
      ],
      items: [
        { x: 6, y: 2, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #1 (2×4) — Outputs cooked cocaine to Storage B." },
        { x: 16, y: 2, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #2 (4×2) — Outputs cooked cocaine to Storage B." },
        { x: 19, y: 6, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #3 (2×4) — Outputs cooked cocaine to Storage B." },
        { x: 19, y: 11, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #4 (2×4) — Outputs cooked cocaine to Storage B." },
        { x: 19, y: 15, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #5 (2×4) — Outputs cooked cocaine to Storage A." },
        { x: 19, y: 20, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #6 (2×4) — Outputs cooked cocaine to Storage A." },
        { x: 6, y: 24, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #7 (2×4) — Outputs cooked cocaine to Storage A." },
        { x: 16, y: 26, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #8 (4×2) — Outputs cooked cocaine to Storage A." },

        { x: 9, y: 6, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #1 (4×4) — Fed Gas + Coca Leaf by Handler 2; paired 1-to-1 with Lab Oven." },
        { x: 13, y: 6, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #2 (4×4) — Fed Gas + Coca Leaf by Handler 2; paired 1-to-1 with Lab Oven." },
        { x: 9, y: 11, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #3 (4×4) — Fed Gas + Coca Leaf by Handler 2; paired 1-to-1 with Lab Oven." },
        { x: 13, y: 11, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #4 (4×4) — Fed Gas + Coca Leaf by Handler 2; paired 1-to-1 with Lab Oven." },
        { x: 9, y: 15, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #5 (4×4) — Fed Gas + Coca Leaf by Handler 3; paired 1-to-1 with Lab Oven." },
        { x: 13, y: 15, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #6 (4×4) — Fed Gas + Coca Leaf by Handler 3; paired 1-to-1 with Lab Oven." },
        { x: 9, y: 20, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #7 (4×4) — Fed Gas + Coca Leaf by Handler 3; paired 1-to-1 with Lab Oven." },
        { x: 13, y: 20, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #8 (4×4) — Fed Gas + Coca Leaf by Handler 3; paired 1-to-1 with Lab Oven." },

        { x: 21, y: 8, w: 4, h: 2, color: "#9ca3af", label: "STORAGE B", info: "Huge Storage Closet: 'STORAGE B' (4×2) — Finished cocaine output from Left/Upper Lab Ovens (no filter)." },
        { x: 21, y: 13, w: 2, h: 4, color: "#9ca3af", label: "GAS+<br>LEAF", info: "Huge Storage Closet: 'GAS + LEAF' (2×4) — Top row: all Gasoline | Bottom row: all Coca Leaf." },
        { x: 21, y: 20, w: 4, h: 2, color: "#9ca3af", label: "STORAGE A", info: "Huge Storage Closet: 'STORAGE A' (4×2) — Finished cocaine output from Right/Lower Lab Ovens (no filter)." },
        { x: 36, y: 2, w: 4, h: 2, color: "#9ca3af", label: "SOIL", info: "Huge Storage Closet: 'SOIL' (4×2) — Filtered for Extra Long Life Soil." },
        { x: 35, y: 13, w: 2, h: 4, color: "#9ca3af", label: "SUPP<br>2×4", info: "Huge Storage Closet: 'SUPPLIES' (2×4) — 2 Soil | 2 PGR | 2 Fertilizer | 2 Coca Seeds | 12 Coca Leaf." },
        { x: 42, y: 14, w: 4, h: 2, color: "#9ca3af", label: "COCA", info: "Huge Storage Closet: 'COCA' (4×2) — Filtered for all Coca Seeds." },
        { x: 36, y: 26, w: 4, h: 2, color: "#9ca3af", label: "PGR + FERT", info: "Huge Storage Closet: 'PGR + FERTILIZER' (4×2) — Top row: full PGR | Bottom row: full Fertilizer." },

        { x: 21, y: 2, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #1 (3×2) — Heavenly Quality threshold 20 → Destination: GAS + LEAF." },
        { x: 24, y: 2, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #2 (3×2) — Heavenly Quality threshold 20 → Destination: GAS + LEAF." },
        { x: 27, y: 2, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #3 (3×2) — Heavenly Quality threshold 20 → Destination: GAS + LEAF." },
        { x: 30, y: 2, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #4 (3×2) — Heavenly Quality threshold 20 → Destination: GAS + LEAF." },
        { x: 33, y: 2, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #5 (3×2) — Heavenly Quality threshold 20 → Destination: GAS + LEAF." },
        { x: 21, y: 4, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Top Drying Wing Left)" },
        { x: 34, y: 4, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Top Drying Wing Right)" },
        { x: 21, y: 6, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #6 (3×2)" },
        { x: 24, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "Top Drying Rack #7 (2×3 vertical)" },
        { x: 27, y: 5, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #8 (3×2 center)" },
        { x: 31, y: 5, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "Top Drying Rack #9 (2×3 vertical)" },
        { x: 33, y: 6, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #10 (3×2)" },

        { x: 21, y: 22, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #1 (3×2) — Heavenly Quality threshold 20 → Destination: GAS + LEAF." },
        { x: 24, y: 22, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "Bottom Drying Rack #2 (2×3 vertical)" },
        { x: 27, y: 23, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #3 (3×2 center)" },
        { x: 31, y: 22, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "Bottom Drying Rack #4 (2×3 vertical)" },
        { x: 33, y: 22, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #5 (3×2)" },
        { x: 21, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Bottom Drying Wing Left)" },
        { x: 34, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Bottom Drying Wing Right)" },
        { x: 21, y: 26, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #6 (3×2)" },
        { x: 24, y: 26, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #7 (3×2)" },
        { x: 27, y: 26, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #8 (3×2)" },
        { x: 30, y: 26, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #9 (3×2)" },
        { x: 33, y: 26, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #10 (3×2)" },

        ...Array.from({ length: 6 }, (_, i) => ({ x: 25 + i, y: 11, w: 1, h: 3, color: "#94a3b8", label: "L", fn: "locker", info: `Employee Locker #${i + 1} (1×3) — Give 20 baggies of Employee Mix first!` })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 25 + i, y: 16, w: 1, h: 3, color: "#94a3b8", label: "L", fn: "locker", info: `Employee Locker #${i + 7} (1×3) — Give 20 baggies of Employee Mix first!` })),

        { x: 40, y: 2, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Suspension Rack → Coca Seeds + PGR + Fertilizer → SUPPLIES." },
        { x: 42, y: 2, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 2, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 40, y: 4, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 5, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Grow Zone Upper-Right)" },

        { x: 40, y: 8, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 42, y: 8, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 8, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 40, y: 10, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 42, y: 10, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 10, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 12, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Grow Zone Mid-Upper)" },

        { x: 44, y: 16, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Grow Zone Mid-Lower)" },
        { x: 40, y: 18, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 42, y: 18, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 18, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 40, y: 20, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 42, y: 20, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 20, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },

        { x: 44, y: 23, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Grow Zone Lower-Right)" },
        { x: 40, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 40, y: 26, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 42, y: 26, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" },
        { x: 44, y: 26, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "Moisture-Preserving Pot + Light + Rack" }
      ]
    },
    filters: [
      { name: "GAS + LEAF (Center-Left 2×4)", desc: "Top row = all Gasoline | Bottom row = all Coca Leaf." },
      { name: "STORAGE A & STORAGE B (4×2)", desc: "No filters — finished cocaine outputs (Right/Lower Lab Ovens → STORAGE A; Left/Upper Lab Ovens → STORAGE B)." },
      { name: "COCA (Right 4×2)", desc: "Filtered for all Coca Seeds." },
      { name: "SUPPLIES (Center-Right 2×4)", desc: "2 slots Extra Long Life Soil | 2 slots PGR | 2 slots Fertilizer | 2 slots Coca Seeds | 12 slots Coca Leaf." },
      { name: "SOIL & PGR + FERTILIZER (4×2)", desc: "SOIL = Extra Long Life Soil | PGR + FERTILIZER = Top row full PGR, Bottom row full Fertilizer." }
    ],
    equipment: [
      { name: "Moisture-Preserving Pots", qty: "20" },
      { name: "Full-Spectrum Lights", qty: "20" },
      { name: "Suspension Racks", qty: "20" },
      { name: "Drying Racks", qty: "20" },
      { name: "AC Units (8 Downstairs shown + 6 Upstairs)", qty: "14" },
      { name: "Cauldrons", qty: "8" },
      { name: "Lab Ovens", qty: "8" },
      { name: "Huge Storage Closets", qty: "7" },
      { name: "Lockers", qty: "12" }
    ],
    stocking: [
      { name: "Extra Long Life Soil (Loading Bay 2)", vendor: "Oscar's Store", qty: "160" },
      { name: "Gasoline (Order 160 twice → Loading Bay 2)", vendor: "Oscar's Store", qty: "320" },
      { name: "PGR & Fertilizer (Order 60 three times → Bay 1)", vendor: "Dan's Hardware", qty: "180 each" },
      { name: "Coca Seeds (Order 120 twice → Loading Bay 1)", vendor: "Salvador", qty: "240" }
    ],
    routes: [
      {
        role: "BOTANISTS 1–5",
        title: "4 Pots + 4 Drying Racks Each",
        steps: [
          "Locker → SUPPLIES → 4 Pots + 4 Drying Racks on the same side of the warehouse."
        ]
      },
      {
        role: "CHEMISTS 1–4",
        title: "2 Cauldrons + 2 Lab Ovens Each",
        steps: [
          "Locker → 2 Cauldrons + 2 matching Lab Ovens on the same side."
        ]
      },
      {
        role: "HANDLERS 1–3",
        title: "Bay Unload & Cauldron Feeding",
        steps: [
          "Handler 1: Bay 2 → SOIL & GAS + LEAF; SOIL, COCA, and PGR + FERTILIZER → SUPPLIES.",
          "Handler 2: Bay 1 → COCA; GAS + LEAF → First 4 Cauldrons.",
          "Handler 3: Bay 1 → PGR + FERTILIZER; GAS + LEAF → Remaining 4 Cauldrons."
        ]
      }
    ],
    tips: [
      "Pots sit along the right wall because Chemists (6-hour cauldron cycle) are the bottleneck.",
      "Collect finished cocaine from STORAGE A & STORAGE B and haul to the Barn for 4-step mixing."
    ]
  },
  {
    id: "barn",
    name: "6. Barn",
    iconKey: "mixingHub",
    chapterTime: "32:56 – 43:10",
    chapterDesc: "3-Lane Mixing & Packaging Hub",
    pipeline: "Unmixed Supply → 3× (Banana → Cuke → Horse → Bean) → 2 Brick Presses + 1 Packaging Mk2",
    primaryFns: ["mixer", "press", "pack"],
    cost: "$64,700",
    staffSummary: "3 Chemists, 5 Handlers, 2 Botanists",
    role: "3-Lane Mixing Hub",
    tileMap: {
      cols: 40,
      rows: 32,
      cellPx: 19,
      legend: [
        { color: "#93c5fd", label: "Mixing Mk2 (12)", fn: "mixer" },
        { color: "#fed7aa", label: "Brick Press (2)", fn: "press" },
        { color: "#fde68a", label: "Packaging Mk2 (1)", fn: "pack" },
        { color: "#a7f3d0", label: "Air Pot (6)", fn: "pot" },
        { color: "#f8fafc", label: "Drying Rack (10)", fn: "drying" },
        { color: "#e0f2fe", label: "AC Unit", fn: "ac" },
        { color: "#9ca3af", label: "Storage Closets", fn: "storage" },
        { color: "#94a3b8", label: "Lockers (10)", fn: "locker" },
        { color: "#fde047", label: "Loading Bays", fn: "loadingBay" }
      ],
      walls: [
        ...Array.from({ length: 34 }, (_, i) => [5 + i, 1]),
        ...Array.from({ length: 11 }, (_, i) => [5, 2 + i]),
        ...Array.from({ length: 12 }, (_, i) => [5, 19 + i]),
        ...Array.from({ length: 29 }, (_, i) => [38, 2 + i]),
        ...Array.from({ length: 32 }, (_, i) => [6 + i, 30])
      ],
      specialTiles: [
        { x: 1, y: 2, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 1", info: "Upper Loading Bay (3×5) — Handler 1 unloads Banana, Cuke, Horse Juice & Mega Bean into Station A/B/C closets." },
        { x: 1, y: 25, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 2", info: "Lower Loading Bay (3×5) — Handler 5 unloads GDP Seeds & Extra Long Life Soil." },
        { x: 5, y: 13, w: 1, h: 6, color: "#fde047", fn: "door", info: "Barn Main Shutter Entrance (6 tiles wide)." },
        { x: 34, y: 11, w: 4, h: 8, color: "#f87171", info: "Barn Stairwell / Loft Zone (4×8) — 2 additional AC units sit upstairs on the loft." },
        ...[2, 11, 20, 29].flatMap(py => [6, 14, 22, 30, 37].map(px => ({
          x: px, y: py, w: 1, h: 1, color: "#92400e", info: "Barn Structural Support Pillar (1×1)."
        })))
      ],
      items: [
        { x: 6, y: 3, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Stn A Press", info: "Huge Delivery Closet: 'Station A Press' (4×2) — 5 Banana | 5 Cuke | 5 Horse Juice | 5 Mega Bean." },
        { x: 6, y: 6, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Stn B Pack", info: "Huge Delivery Closet: 'Station B Pack' (4×2) — 5 Banana | 5 Cuke | 5 Horse Juice | 5 Mega Bean." },
        { x: 6, y: 9, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Stn C Press", info: "Huge Delivery Closet: 'Station C Press' (4×2) — 5 Banana | 5 Cuke | 5 Horse Juice | 5 Mega Bean." },

        { x: 6, y: 21, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Stn A Unmix", info: "Huge Closet: 'Station A Unmixed' (4×2) — Manually load unmixed Meth, Shrooms, or Cocaine for Lane A." },
        { x: 6, y: 24, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Stn B Unmix", info: "Huge Closet: 'Station B Unmixed' (4×2) — Manually load unmixed Meth, Shrooms, or Cocaine for Lane B." },
        { x: 6, y: 27, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Stn C Unmix", info: "Huge Closet: 'Station C Unmixed' (4×2) — Manually load unmixed Meth, Shrooms, or Cocaine for Lane C." },

        { x: 11, y: 4, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Cuke", info: "Lane A Step 2: Cuke Station (4×2) — Threshold 20 → Outputs to Horse Station." },
        { x: 15, y: 4, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Bean", info: "Lane A Step 4: Bean Station (4×2) — Threshold 20 → Outputs to Brick Press." },
        { x: 11, y: 7, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Banana", info: "Lane A Step 1: Banana Station (4×2) — Receives Station A Unmixed; Threshold 20 → Cuke Station." },
        { x: 15, y: 7, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Horse", info: "Lane A Step 3: Horse Station (4×2) — Threshold 20 → Outputs to Bean Station." },

        { x: 14, y: 11, w: 4, h: 1, color: "#d1d5db", fn: "storage", label: "Baggies", info: "Large Storage Closet: 'Baggies' (4×1) — Manually stocked with Baggies for Lane B Packaging Station Mk2." },

        { x: 11, y: 13, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Cuke", info: "Lane B Step 2: Cuke Station (4×2) — Threshold 20 → Outputs to Horse Station." },
        { x: 15, y: 13, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Bean", info: "Lane B Step 4: Bean Station (4×2) — Threshold 20 → Outputs to Packaging Station Mk2." },
        { x: 11, y: 16, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Banana", info: "Lane B Step 1: Banana Station (4×2) — Receives Station B Unmixed; Threshold 20 → Cuke Station." },
        { x: 15, y: 16, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Horse", info: "Lane B Step 3: Horse Station (4×2) — Threshold 20 → Outputs to Bean Station." },

        { x: 14, y: 20, w: 4, h: 1, color: "#d1d5db", fn: "storage", label: "Jars", info: "Large Storage Closet: 'Jars' (4×1) — Manually stocked with Jars for Lane B Packaging Station Mk2." },

        { x: 11, y: 22, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Cuke", info: "Lane C Step 2: Cuke Station (4×2) — Threshold 20 → Outputs to Horse Station." },
        { x: 15, y: 22, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Bean", info: "Lane C Step 4: Bean Station (4×2) — Threshold 20 → Outputs to Brick Press." },
        { x: 11, y: 25, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Banana", info: "Lane C Step 1: Banana Station (4×2) — Receives Station C Unmixed; Threshold 20 → Cuke Station." },
        { x: 15, y: 25, w: 4, h: 2, color: "#93c5fd", fn: "mixer", label: "Horse", info: "Lane C Step 3: Horse Station (4×2) — Threshold 20 → Outputs to Bean Station." },

        { x: 21, y: 5, w: 2, h: 2, color: "#fed7aa", fn: "press", label: "Brick<br>Press", info: "Lane A Brick Press (2×2) — Presses finished 4-mix bricks into Storage A Pressed." },
        { x: 23, y: 4, w: 2, h: 4, color: "#9ca3af", fn: "storage", label: "Stg A<br>Press", info: "Huge Closet: 'Storage A Pressed' (2×4) — Finished bricks from Lane A." },
        { x: 23, y: 8, w: 2, h: 4, color: "#9ca3af", fn: "storage", label: "Soil<br>Stg", info: "Huge Closet: 'Soil Storage' (2×4) — Filtered for Extra Long Life Soil." },

        { x: 25, y: 2, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #1 (3×2) — Heavenly Quality threshold 20 → Destination: Station C Unmixed." },
        { x: 25, y: 4, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #2 (3×2)" },
        { x: 28, y: 4, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Top Drying Wing)" },
        { x: 25, y: 6, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #3 (3×2)" },
        { x: 25, y: 8, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #4 (3×2)" },
        { x: 28, y: 8, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Top Drying Wing)" },
        { x: 25, y: 10, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Top Drying Rack #5 (3×2)" },

        { x: 21, y: 14, w: 2, h: 4, color: "#fde68a", fn: "pack", label: "Pack<br>Mk2", info: "Packaging Station Mk2 (2×4) — Packs Lane B finished mix into Jars & Baggies → Storage B Packed." },
        { x: 23, y: 14, w: 2, h: 4, color: "#9ca3af", fn: "storage", label: "Stg B<br>Pack", info: "Huge Closet: 'Storage B Packed' (2×4) — Finished Jars/Baggies ready for dealers." },
        { x: 25, y: 15, w: 4, h: 2, color: "#9ca3af", fn: "storage", label: "Supplies", info: "Huge Closet: 'Supplies' (4×2) — 7 GDP Seeds | 7 Extra Long Life Soil | 6 GDP Bud." },

        { x: 23, y: 20, w: 2, h: 4, color: "#9ca3af", fn: "storage", label: "Seed<br>Stg", info: "Huge Closet: 'Seed Storage' (2×4) — Filtered for Granddaddy Purple Seeds." },
        { x: 23, y: 24, w: 2, h: 4, color: "#9ca3af", fn: "storage", label: "Stg C<br>Press", info: "Huge Closet: 'Storage C Pressed' (2×4) — Finished bricks from Lane C." },
        { x: 21, y: 25, w: 2, h: 2, color: "#fed7aa", fn: "press", label: "Brick<br>Press", info: "Lane C Brick Press (2×2) — Presses finished 4-mix bricks into Storage C Pressed." },

        { x: 25, y: 20, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #1 (3×2) — Heavenly Quality threshold 20 → Destination: Station B Unmixed." },
        { x: 25, y: 22, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #2 (3×2)" },
        { x: 28, y: 22, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Bottom Drying Wing)" },
        { x: 25, y: 24, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #3 (3×2)" },
        { x: 25, y: 26, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #4 (3×2)" },
        { x: 28, y: 26, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Bottom Drying Wing)" },
        { x: 25, y: 28, w: 3, h: 2, color: "#f8fafc", label: "Drying", info: "Bottom Drying Rack #5 (3×2)" },

        ...Array.from({ length: 5 }, (_, i) => ({ x: 29 + i, y: 13, w: 1, h: 3, color: "#94a3b8", label: "L", fn: "locker", info: `Barn Locker #${i + 1} (1×3) — Give 20 baggies of Employee Mix first.` })),
        ...Array.from({ length: 5 }, (_, i) => ({ x: 29 + i, y: 16, w: 1, h: 3, color: "#94a3b8", label: "L", fn: "locker", info: `Barn Locker #${i + 6} (1×3) — Give 20 baggies of Employee Mix first.` })),

        { x: 34, y: 4, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #1 (2×2) + Full-Spectrum Light + Suspension Rack → GDP Seeds → Supplies." },
        { x: 32, y: 6, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #2 (2×2) + Full-Spectrum Light + Suspension Rack → GDP Seeds → Supplies." },
        { x: 34, y: 6, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Top-Right Air Pot Cluster)" },
        { x: 34, y: 8, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #3 (2×2) + Full-Spectrum Light + Suspension Rack → GDP Seeds → Supplies." },

        { x: 34, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #4 (2×2) + Full-Spectrum Light + Suspension Rack → GDP Seeds → Supplies." },
        { x: 32, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #5 (2×2) + Full-Spectrum Light + Suspension Rack → GDP Seeds → Supplies." },
        { x: 34, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (Bottom-Right Air Pot Cluster)" },
        { x: 34, y: 26, w: 2, h: 2, color: "#a7f3d0", label: "Air<br>Pot", info: "Air Pot #6 (2×2) + Full-Spectrum Light + Suspension Rack → GDP Seeds → Supplies." }
      ]
    },
    filters: [
      { name: "Station A Press / B Pack / C Press (3 Huge)", desc: "Each filtered in sections of 5: 5 Banana | 5 Cuke | 5 Horse Juice | 5 Mega Bean." },
      { name: "Station A / B / C Unmixed (3 Huge)", desc: "No filters — manually load unmixed Meth, Shrooms, & Cocaine collected from your other properties." },
      { name: "Supplies (Center-Right 4×2)", desc: "7 Granddaddy Purple Seeds | 7 Extra Long Life Soil | 6 Granddaddy Purple Bud." },
      { name: "Soil, Seed, Baggies & Jars Closets", desc: "Soil Storage = Extra Long Life Soil | Seed Storage = GDP Seeds | 2 Large Closets = Baggies & Jars." }
    ],
    equipment: [
      { name: "Mixing Stations Mk2 (3 Lanes × 4)", qty: "12" },
      { name: "Huge Storage Closets", qty: "12" },
      { name: "Large Storage Closets", qty: "2" },
      { name: "Brick Presses (Lanes A & C)", qty: "2" },
      { name: "Packaging Station Mk2 (Lane B)", qty: "1" },
      { name: "Drying Racks (Video corrects 14 → 10)", qty: "10" },
      { name: "AC Units (6 shown downstairs + 2 upstairs loft)", qty: "8" },
      { name: "Air Pots + Lights + Suspension Racks", qty: "6" },
      { name: "Lockers", qty: "10" }
    ],
    stocking: [
      { name: "Banana, Cuke, Horse Juice, Mega Bean (80 × 2 Gas Marts)", vendor: "Gas Mart 1 & 2", qty: "160 each" },
      { name: "Granddaddy Purple Seeds & Soil (→ Bay 2)", vendor: "Handy Hank's", qty: "160 each" },
      { name: "Baggies & Jars (Manual stock)", vendor: "Hardware Store", qty: "240 each" }
    ],
    routes: [
      {
        role: "CHEMISTS 1, 2 & 3",
        title: "1 Chemist per 4-Step Mixing Lane",
        steps: [
          "Locker → Banana → Cuke → Horse → Bean on assigned lane (Threshold = 20 on all)."
        ]
      },
      {
        role: "HANDLERS 1–5",
        title: "Deliveries, Lane Feeding & Grow Supplies",
        steps: [
          "Handler 1: Bay 1 → Station A/B/C closets; Jars & Baggies → Packaging Station Mk2.",
          "Handlers 2, 3, 4: Feed their lane's 4 mixers + route Station Unmixed → Banana Mixer.",
          "Handler 5: Bay 2 → Supplies, Seed, & Soil closets; Soil & Seeds → Supplies."
        ]
      },
      {
        role: "BOTANISTS 1 & 2",
        title: "Right-Wing Weed Grow & Dry",
        steps: [
          "1 per side: Locker → Supplies → 3 Air Pots + 5 Drying Racks each."
        ]
      }
    ],
    tips: [
      "Video correction at 33:48: Place 10 drying racks (5 per side), not 14.",
      "Discover the full 4-step recipe in your save before leaving employees alone, or the chain stops before the Brick Press.",
      "Route finished products from Sweatshop, Storage Unit, Warehouse, and Manor into Station A/B/C Unmixed."
    ]
  },
  {
    id: "manor",
    name: "7. Hyland Manor",
    iconKey: "empire",
    chapterTime: "43:11 – 43:41+",
    chapterDesc: "Endgame Cocaine Empire",
    pipeline: "Twin-Wing 20 Pots + 20 Drying Racks → 8 Cauldrons + 8 Lab Ovens (3 Loading Bays, Loft Lockers)",
    primaryFns: ["cauldron", "oven", "pot"],
    cost: "Endgame ($250k Property)",
    staffSummary: "5 Botanists, 4 Chemists, 3 Handlers",
    role: "Endgame Coca Empire",
    tileMap: {
      cols: 45,
      rows: 34,
      cellPx: 19,
      legend: [
        { color: "#f9a8d4", label: "Cauldron (8)", fn: "cauldron" },
        { color: "#fca5a5", label: "Lab Oven (8)", fn: "oven" },
        { color: "#a7f3d0", label: "Moisture Pot (20)", fn: "pot" },
        { color: "#f8fafc", label: "Drying Rack (20)", fn: "drying" },
        { color: "#e0f2fe", label: "AC Unit (10)", fn: "ac" },
        { color: "#9ca3af", label: "Storage Closets (9)", fn: "storage" },
        { color: "#fde047", label: "Loading Bays (3)", fn: "loadingBay" }
      ],
      walls: [
        ...Array.from({ length: 19 }, (_, i) => [1 + i, 1]),
        ...Array.from({ length: 21 }, (_, i) => [23 + i, 1]),
        ...Array.from({ length: 25 }, (_, i) => [1, 2 + i]),
        ...Array.from({ length: 25 }, (_, i) => [43, 2 + i]),
        ...Array.from({ length: 18 }, (_, i) => [2 + i, 26]),
        ...Array.from({ length: 20 }, (_, i) => [23 + i, 26])
      ],
      specialTiles: [
        { x: 20, y: 1, w: 3, h: 3, color: "#fde047", fn: "door", info: "Manor North Entrance Vestibule (3×3)." },
        { x: 20, y: 24, w: 3, h: 3, color: "#fde047", fn: "door", info: "Manor South Main Entrance Vestibule (3×3)." },
        { x: 23, y: 8, w: 4, h: 13, color: "#f87171", info: "Manor Grand Stairwell / Catwalk Access (4×13) — leads upstairs to all 12 Employee Lockers." },
        { x: 2, y: 11, w: 1, h: 6, color: "#d97706", info: "West Side Catwalk / Alcove Strip (1×6)." },
        { x: 42, y: 11, w: 1, h: 6, color: "#d97706", info: "East Side Catwalk / Alcove Strip (1×6)." },
        { x: 2, y: 28, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 1", info: "Loading Bay #1 (West)" },
        { x: 7, y: 28, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 2", info: "Loading Bay #2 (Center-West)" },
        { x: 40, y: 28, w: 3, h: 5, color: "#fde047", fn: "loadingBay", label: "Bay 3", info: "Loading Bay #3 (East)" }
      ],
      items: [
        { x: 2, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #1 (West)" },
        { x: 6, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #2 (West)" },
        { x: 10, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #3 (West)" },
        { x: 14, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #4 (West)" },
        { x: 27, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #5 (East)" },
        { x: 31, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #6 (East)" },
        { x: 35, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #7 (East)" },
        { x: 39, y: 2, w: 4, h: 4, color: "#f9a8d4", label: "Cauldron", info: "Cauldron #8 (East)" },

        { x: 2, y: 7, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #1 (West Outer) → Outputs to Storage A." },
        { x: 4, y: 9, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #2 (West Inner) → Outputs to Storage A." },
        { x: 12, y: 9, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #3 (West Inner) → Outputs to Storage A." },
        { x: 16, y: 7, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #4 (West Outer) → Outputs to Storage A." },

        { x: 27, y: 7, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #5 (East Outer) → Outputs to Storage B." },
        { x: 29, y: 9, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #6 (East Inner) → Outputs to Storage B." },
        { x: 37, y: 9, w: 4, h: 2, color: "#fca5a5", label: "Lab Oven", info: "Lab Oven #7 (East Inner) → Outputs to Storage B." },
        { x: 41, y: 7, w: 2, h: 4, color: "#fca5a5", label: "Lab<br>Oven", info: "Lab Oven #8 (East Outer) → Outputs to Storage B." },

        { x: 3, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #1" },
        { x: 3, y: 14, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (West Drying Wing)" },
        { x: 3, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #2" },
        { x: 5, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #3" },
        { x: 5, y: 14, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #4" },
        { x: 5, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #5" },
        { x: 9, y: 13, w: 2, h: 4, color: "#9ca3af", label: "Stg<br>A", info: "Huge Storage Closet: 'Storage A' (2×4) — Finished cocaine output from West Lab Ovens." },
        { x: 13, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #6" },
        { x: 13, y: 14, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #7" },
        { x: 13, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #8" },
        { x: 15, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #9" },
        { x: 15, y: 14, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (West Drying Wing)" },
        { x: 15, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "West Drying Rack #10" },

        { x: 28, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #1" },
        { x: 28, y: 14, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (East Drying Wing)" },
        { x: 28, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #2" },
        { x: 30, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #3" },
        { x: 30, y: 14, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #4" },
        { x: 30, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #5" },
        { x: 34, y: 13, w: 2, h: 4, color: "#9ca3af", label: "Stg<br>B", info: "Huge Storage Closet: 'Storage B' (2×4) — Finished cocaine output from East Lab Ovens." },
        { x: 38, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #6" },
        { x: 38, y: 14, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #7" },
        { x: 38, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #8" },
        { x: 40, y: 11, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #9" },
        { x: 40, y: 14, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (East Drying Wing)" },
        { x: 40, y: 17, w: 2, h: 3, color: "#f8fafc", label: "Dry", info: "East Drying Rack #10" },

        { x: 18, y: 8, w: 2, h: 4, color: "#9ca3af", label: "Sup<br>2×4", info: "Huge Storage Closet: 'Supplies' (2×4) — 2 Soil | 2 PGR | 2 Fertilizer | 2 Coca Seeds | 12 Coca Leaf." },
        { x: 18, y: 12, w: 2, h: 4, color: "#9ca3af", label: "PGR+<br>Fert", info: "Huge Storage Closet: 'PGR + Fertilizer' (2×4) — Top row PGR | Bottom row Fertilizer." },
        { x: 18, y: 16, w: 2, h: 4, color: "#9ca3af", label: "Gas+<br>Leaf", info: "Huge Storage Closet: 'Gas + Leaf' (2×4) — Top row Gasoline | Bottom row Coca Leaf." },
        { x: 22, y: 6, w: 4, h: 2, color: "#9ca3af", label: "Seed Stg", info: "Huge Storage Closet: 'Seed Storage' (4×2) — Filtered for all Coca Seeds." },
        { x: 22, y: 8, w: 1, h: 4, color: "#d1d5db", label: "S", fn: "storage", info: "Large Storage Closet: 'Soil Storage' (1×4) — Filtered for Extra Long Life Soil." },
        { x: 22, y: 12, w: 1, h: 4, color: "#d1d5db", label: "A", fn: "storage", info: "Large Storage Closet: 'Storage A Extras' (1×4) — Overflow cocaine storage." },
        { x: 22, y: 16, w: 1, h: 4, color: "#d1d5db", label: "B", fn: "storage", info: "Large Storage Closet: 'Storage B Extras' (1×4) — Overflow cocaine storage." },

        { x: 9, y: 20, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #10 (Top Spire)" },
        { x: 4, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #5" },
        { x: 6, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #6" },
        { x: 9, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #7" },
        { x: 12, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #8" },
        { x: 14, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #9" },
        { x: 3, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #1" },
        { x: 5, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (West Pot Wing)" },
        { x: 7, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #2" },
        { x: 9, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (West Pot Wing)" },
        { x: 11, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #3" },
        { x: 13, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (West Pot Wing)" },
        { x: 15, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "West Moisture-Preserving Pot #4" },

        { x: 34, y: 20, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #20 (Top Spire)" },
        { x: 29, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #15" },
        { x: 31, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #16" },
        { x: 34, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #17" },
        { x: 37, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #18" },
        { x: 39, y: 22, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #19" },
        { x: 28, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #11" },
        { x: 30, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (East Pot Wing)" },
        { x: 32, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #12" },
        { x: 34, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (East Pot Wing)" },
        { x: 36, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #13" },
        { x: 38, y: 24, w: 2, h: 2, color: "#e0f2fe", label: "AC", info: "AC Unit (East Pot Wing)" },
        { x: 40, y: 24, w: 2, h: 2, color: "#a7f3d0", label: "Pot", info: "East Moisture-Preserving Pot #14" }
      ]
    },
    filters: [
      { name: "Supplies (Center-Left 2×4)", desc: "2 slots Extra Long Life Soil | 2 slots PGR | 2 slots Fertilizer | 2 slots Coca Seeds | 12 slots Coca Leaf." },
      { name: "PGR + Fertilizer & Gas + Leaf (2×4)", desc: "PGR + Fertilizer = Top row PGR, Bottom row Fertilizer | Gas + Leaf = Top row Gasoline, Bottom row Coca Leaf." },
      { name: "Seed Storage (Huge 4×2) & Soil Storage (Large 1×4)", desc: "Seed Storage = all Coca Seeds | Soil Storage = Extra Long Life Soil." },
      { name: "Storage A/B (Huge 2×4) & Storage A/B Extras (Large 1×4)", desc: "No filters — finished cocaine outputs from West & East Lab Ovens plus overflow closets." }
    ],
    equipment: [
      { name: "Moisture-Preserving Pots", qty: "20" },
      { name: "Full-Spectrum Lights", qty: "20" },
      { name: "Suspension Racks", qty: "20" },
      { name: "Drying Racks", qty: "20" },
      { name: "Cauldrons", qty: "8" },
      { name: "Lab Ovens", qty: "8" },
      { name: "AC Units (4 Drying Wings + 6 Pot Wings)", qty: "10" },
      { name: "Huge Storage Closets", qty: "6" },
      { name: "Large Storage Closets", qty: "3" },
      { name: "Lockers (Upstairs Loft)", qty: "12" }
    ],
    stocking: [
      { name: "Extra Long Life Soil & Gasoline", vendor: "Oscar's Store", qty: "160 / 320" },
      { name: "PGR, Fertilizer & Coca Seeds", vendor: "Dan's / Salvador", qty: "180 / 180 / 240" }
    ],
    routes: [
      {
        role: "STAFF (12 TOTAL)",
        title: "5 Botanists, 4 Chemists, 3 Handlers",
        steps: [
          "Botanists (5): 4 Pots + 4 Drying Racks each.",
          "Chemists (4): 2 Cauldrons + 2 Lab Ovens each.",
          "Handlers (3): Unload the 3 exterior Loading Bays into storage closets & feed Gas + Coca Leaf to the 8 Cauldrons."
        ]
      }
    ],
    tips: [
      "All 12 Employee Lockers are located upstairs via the central stairwell.",
      "Mirrors the Warehouse's 20 Pots / 20 Drying Racks / 8 Cauldrons / 8 Lab Ovens production engine for double endgame cocaine output."
    ]
  }
];
